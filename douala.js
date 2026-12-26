var configDouala = {
    nom: "Douala",
    urlCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSq9OEZUP1AT0zs08bc4G3Z4gmirf0g8tRq0WztCRCXsOfMf_tZTZI9qupwPm-8sPMDvGvHnTzGjaCo/pub?output=csv",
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
        "Atlantic Bilingual Collège": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Colbex College Bilingue de L'exactitude": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Alfred Saker": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collége André Malraux": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "College Bilingue de l'unité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue du Centre": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue Excellence Tercio": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue FO KAMGA 2": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège bilingue l'orchidee": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue La Bergère": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue la Perfection": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue Les Rachetes": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue Mafi Lowa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Bilingue New Look": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège bilingue petit Rousseau": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "College Bilingue Polyvalent de Yassa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "College Bilingue Royal-Ndogbong": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Catholique Notre Dame": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Catholique Saint Charles Boréomée": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Charles de Gaulle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Chevreul": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Comeuk": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Copseco": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège CPFO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège CPLN": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège de l'Agape": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège de la Maternité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège de la Responsabilité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège de La Salle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège de La Vallée": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège de Ndogmbe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège du Levant": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège du Renouveau Centre Social": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Esao": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège et Lycée Dominique Savio": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Évangélique": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège EYENGA NKONGO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Fanon et Cesar": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "College Fosto Daniel d'Oyack": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Fotso Daniel": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Henri Dumont": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collége Herphil": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Impérial Lozena": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège INTAC": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège INTEG": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Kamtchoum-Ndami": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège King AKWA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège L'Educateur": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège La Conquette": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège La Roche": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Lamartine Cefop": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Le Nil": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Les Conquerants COL-CO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Libermann": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Mahoua Tachomkam": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Maître Fotso": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège MALANGUÉ": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Manga et Sarah": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Moderne Bilingue l'Étoile": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Pascal Tohoua KAMGA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Pilote Bilingue de KOTTO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Polyvalent BÉPANDA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Polyvalent Bilingue Baho": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Polyvalent de DOUALA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Polyvalent Deogratias": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Polyvalent Maria Goretti": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Polyvalent Sainte Louise": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Pozam": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Prime Agnesseau": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Privé La Manne": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Privé Laïc André Nguebong": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Privé Laïc Bilingue Saint-Benoît": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège privé laic saint emile": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Privé Moungang": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Privé NKOUALONG": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "College prive Sainte Marthe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Privée la Cadenelle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Protestant Emilie Saker": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "College Saint Esprit": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Saint Joseph Bassa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Saint Michel": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège St. Laurent Ndogpassi III": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Ste. Marthe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Collège Tcheuffa Fils": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Copkoto Collège": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Divine International College of Wisdom": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "ENTREE COLLEGE CHRISTINA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "ETI Collège Annalité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "ITBA Collège": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lauréats Modern Bilingual Secondary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Les Canaris Collège Moderne Bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycee Bilingue de Bekoko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lyceé Bilingue de Bojongo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Bilingue de Deido": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Bilingue de NIALA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée bilingue de sodiko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Bilingue du Génie Militaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Cité des Palmiers": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée d'Akwa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée d'OYAK": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée de Bonamoussadi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée de Japoma": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée de MAKÉPÉ": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée de NDOGHEM": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée de New Bell": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée de Nylon Brazzaville": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée de Nylon Ndogpassi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Joss": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Polyvalent de Bonaberi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Technique de Bonadoumbe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Technique de Nylon Ndogpassi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée Technique Douala Koumassi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Lycée TSF Mongo Joseph": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Menemo Bilingual Collège": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Presbyterian Secondary School of Douala": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Sacred Heart College of Douala": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "STAF Collège": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "Street into Wisdom bilingual College": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement secondaire"},
        "African Institute of Mines": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Akala Institute": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Auto école Européene": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Auto école Moro": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "auto école planète pk10": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Auto école Saint-Cyr": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Centre de Formation Professionelle et Universitaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Centre de Formation Professionnelle d'Excellence": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Centre de Formation Professionnelle d'excellence de Douala": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Elohim Bilingual Institute": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "IAES Institut African des Enseignement Secondaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Bilingue de l'Excellence": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Bilingue Nzihi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Bilingue Tonji": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut d'Études Techniques": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut de Technologie et de Gestion": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut des Sciences Economiques et Sociales": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Moderne Polyvalent": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut National de Statistique": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut NCEASSI": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut NKEUNE Polyvalent Bilingue de MAKÉPÉ": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Panafricain pour le Développement": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent de Bomono-ba-Mbengue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent de BONAMOUSSADI": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent La Sorbone Fondation EPABO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent Martin Luther King": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent Minfana": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent MITANYOU": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent Njo Njo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Polyvalent Ouakam Ndogpassi II": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Privé Polyvalent FOSSO IPPF": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Professionnel des Technologie Industriel": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Saint Louis": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Secondaire de Technologie": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut tech et prof": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Technique Industriel et Commercial": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Universitaire de la Côte": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institut Universitaire Maaron": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Institute Universitaire et Strategique de L'estuaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "IPBP Institut Polyvalent Bilingue Piedjou": {"categorie":"Éducation, recherche et formation","sousCategorie":"Formation professionnelle et métiers"},
        "Clinique de l'Université": { "categorie": "Santé et action sanitaire", "sousCategorie": "Soins, services médicaux et santé spécialisée" },
        "Faculté de Génie Industriel": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Faculté de Médecine et des Sciences Pharmaceutiques": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Faculté des Sciences": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Hipe University Institute": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Institut Superieur": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Institut Superieur de Management": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Institut Supérieur de Technologie et de Management": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Institut Supérieur des Technologies et du Design Industriel": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Institut Supérieur Evangélique des Technologies Appliquées et de Gestion": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "ISTM Institut Supérieur de Technologie et de Management": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "JFN Hightech University Institute": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Saint Louis University Institute": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Université Catholique Saint Jérome": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Université de Douala Campus de Logbesou": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Université de Douala campus Ndog-Bong": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Université de Douala campus principal": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "Université de DOUALA Écoles Doctorales": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement supérieur et universités"},
        "African Bilingual School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "asassa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Auto eécole Flaubert Legrand Ndokoti": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Auto-Ecole Pilote": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Auto-écoles et formation à la conduite" },
        "Auto-école Planète": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Auto-écoles et formation à la conduite" },
        "Bakoko Congregation and school": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Bandom Michel Bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Bilingual Foundation School Mother Berenice": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Bilingual Kindergarden and Primary School Bonaberi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Bilingual Nursery and Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Bright School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "CAFRAD": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Camara Laye Groupe Scolaire Bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "CBC École de Babylone": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "CEBAD": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Centre de Rééducation des Enfants Sourds-CRES": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Centre Linguistique": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Formation linguistique et enseignement des langues" },
        "Centre Linguistique Islamique du Cameroun": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Formation linguistique et enseignement des langues" },
        "Centre Romulus et Remus": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Centre social prive HUP-JEFI": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "CES de Bomono-Bomono": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "CES de Mambanda": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "CFPD": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Charité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Christ the king Bilingual school": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Christina Bilingual Primary school": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Complex bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "complexe de coeur": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Complexe Scolaire Bilingue l'ébène de Yassa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Complexe Scolaire de la Liberté": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Complexe Scolaire INFA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Complexe Scolaire les Bassons": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "crêche": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Crêche Cocotchou": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Crèche et Maternelle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Crêche Gifted Kids": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Crèche Le Mérite": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Crèche Maternelle Primaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Divine Vision English Nursarry and Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Down Nursery School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EACH": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Écoele princess": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Adventiste": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Américaine": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Bilingue Américaine": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Bilingue Arc-en-ciel": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École bilingue de l'estuaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ECOLE BILINGUE DU SOLEIL": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole bilingue la Persévérance Plus": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Bilingue la Pouponnière d&apos;AKWA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Bilingue la Pouponnière d'AKWA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École bilingue la sagesse": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Bilingue Le Grand Monde": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École bilingue martin luther king": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Bilingue Nouvel Espoir": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Bilingue Primaire Maternelle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Bilingue St Vladimir": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Catholique Bilingue Notre Dame": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Catholique de Ndogbong": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Catholique de Newtown Aéroport": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Catholique Notre Dame de Lourdes de Japoma": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Catholique St. Kisito de Bépanda": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École CEBEC": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École CEBEC Bépanda": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole D'excellence Primaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École de Football des Brasseries du Cameroun": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Formation sportive et académies spécialisées" },
        "École de la Paix de Dieu": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École du pneu": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Formation professionnelle et métiers techniques" },
        "École emiraie": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Genie Civile": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Henri Dumont": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École La Colombe de BOKO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École La Conscience de BOKO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École La Prévoyance de MAKÉPÉ": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École la trinité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Les Amis de Jesus": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole maternelle Bonamoussadi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Maternelle Cité des Palmiers": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École maternelle de Bonendale": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Maternelle Dominique Savio": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Maternelle et Primaire Bilingue St. Augustin": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Maternelle et Primaire Les Vainqueurs": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Maternelle La Gloire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "école maternelle lili": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École maternelle monelle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École maternelle petir rousseau": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Maternelle Publique Bojongo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Maternelle Publique de Bekoko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Maternelle Publique de Bilongue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Maternelle Saint Raymond": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École MINSKEDDIES": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Moderne Emili-Fran": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Motue Philomene": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Normale d'Instituteur de l'Enseignemunt General": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Formation des enseignants et écoles normales" },
        "École Normale d'Instituteurs de l'Enseignement Technique de Douala": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Formation des enseignants et écoles normales" },
        "École Petit Joss": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Populaire Bilingue YOYONG": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École primaire bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire Bilingue La Gloire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École primaire bilingue petit Rousseau": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire Catholique": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire Dominique Savio": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire et Maternelle Bilingue Combi 747": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire et Maternelle Bilingue de La Régénération": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire et Maternelle Bilingue La Jeunesse": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Primaire et Maternelle de Bomono-ba-Jedou": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole primaire et maternelle de Bonewonda Akwa Nord": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire et Maternelle du Camp Bertaut": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École primaire et maternelle leader": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École primaire et maternelle ndobo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire et Maternelle Saint Raymond": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire Laïque Bilingüe des Nations": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École primaire mabanda": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole primaire marternel la grâce": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire Maternelle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École primaire maternelle de Nyalla": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Primaire Maternelle Mixte la Paix de Nyalla": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole primaire Mission catholique": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire St. Gerard": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Primaire Ste. Anne": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Prime Laïc de NDOGSEMBI": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privé Bilingue les Oisillons": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privé La Dauphine": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privé Laïc Bonamoussongo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privé Laïque Ouambo Abraham": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privée Alliance": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privée La Fontaine II Bobongo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privée Laïque Bilingue Le Futur Monde": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privée Laïque La Capacité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École privée laïque Le Bobongo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Privée Laïque Primaire et Maternelle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Privee les Conquerants": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole privee Petit Monde": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Public De Yatchika": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole public du C.A.O Bepanda Omnisport": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Bépanda-Bonewanda": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Bilingue de Bonaberi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Bilingue Nkonjibe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Bonadiwoto": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Cité des Palmiers": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique d'Akwa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique d'OYAK": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de BALI": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École publique de Bépanda": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Publique de Bomono-ba-Mbengue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Bonaberi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Bonadoumbe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Bonamatoumbe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Bonamikano": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Bonamouang": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École publique de Bonendale": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole Publique de Deido": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Diboum II": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Dubamba-Bonaloko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de JAPOMA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de la Cité SIC": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Logbessou": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Ndogbong": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Ndogmbe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Ndogpassi III": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Ndogpassi IIIB": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de NEW BELL": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de New Bell Bassa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de New Deido": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Newtown Aéroport": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Nkongmondo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique de Nylon": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ecole publique de Yassa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Mixte de New Bell Aviation": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Newtown Aéroport Bloc 4": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Publique Primaire et Maternelle GR.I et II Cité Berge": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Régionale de Sécurité Incendie": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Saint André": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Saint Bruno": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Saint Louis": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École St. Jean Bosco": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École St. Nicolas Ndogpassi II": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École Ste. Anne": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "École sup de formation professionalle": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Formation professionnelle et métiers techniques" },
        "École Supérieure d’Ingenieur d’Afrique Centrale": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Écoles Publiques Annexes de Bonamoussadi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Écoles Publiques de NDOGBONG Groupe I et II": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Écoles Publiques de New Bell Bamileke": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Écoles Publiques de NKOLOLOUN": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EES Bilingue GBSS de Bobongo": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "El Shadai": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Elidens Bilingue Nursary and Primary School Boko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EMPB Les Sept Nains": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EMPL La Bonté": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ENIEG Écoles Maternelles Annexes": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ENSET": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ENTREE ECOLE MARTERNELLE PRAMAIRE BILINGUE": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPB École Stakis": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPB NISSI": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPIRC": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPL Bilingue La RIVE": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPL La Béthanie": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPL La Destinée": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPL La Rose": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPL Lara": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPL Rivonia": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPLB": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPLB La Promesse": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPM Bilingue Le Reflet": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPM Bilingue LEATA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPM Bilingue TOUMPING": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPM Joseph le Juste": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPM La Fontaine Diboum II": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPM Ste. Agnés Madagascar": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "EPMB Cornerstone": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ESG ISTA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ESIAC": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Excellence": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Fondation Olivia GS Maternelle et Primaire Bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Fondation Pierre Marie DJOKO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Fraternité Modern Bilingual NDS": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "G.B.H.S. BONASSAMA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Gildo Maria Comforting Catholic School Boko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "GROUP SCOLAIR BILINGUE LES COLOMBES": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire A. Gouelle": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Acacias": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Achouka": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Bercy": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue BRIQUINY": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue de la Sagesse": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue de Ndogpassi": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Émergence": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Ernest EYDI Juliana": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue ÉTOILE D'OR": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe scolaire Bilingue La Mère": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue la nouvelle Generation de Boko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue La Pentecôte de BOKO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue la Reference plus": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire bilingue la reliance": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Les Brebis de BOKO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire bilingue marseillai": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Nouvelle Génération de BOKO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Nyabe Bambinos": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Papyrus": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Primaire et Maternelle Tonji": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue Tuedjo Maman Macho": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilingue UNIVERSEL": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe scolaire billingue la martinière": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Bilngue les Fotues": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire CAFRAD": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Charles Nguesson": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Foeje Mandise Mambanda": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire G.S.B Monoma Mbanga Bakoko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire La Confiance BONAMOUSSADI": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe scolaire la Différence": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire la Madone": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire La Paternité": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire La Roche": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire la TENGA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Laïc Bartheregine": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire laïc Etienne": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Laïque La Manne": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire le Djione": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire le Grenier": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Le Plateau": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Moderne Bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Moderne Bilingue WAFO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe scolaire Moderne et Bilingue le Parfait": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire privé laïc Bilingue Madja Boko": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire SABBAT": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Tatie": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Groupe Scolaire Tenfa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "GSB colette et helene": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "GSB La Recherche 2": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "GSB Le Globe": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "GSB Les Dinosaures": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "GSB Les Rois Mages": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Happy Children": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Happy Children School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "HEC": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Holy star bilingual school": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "IAI Annexe de Douala": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "IESBB": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "INS KOLOMBO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "INSAM": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "INSTAP": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Institue Superieure des Techniques Economiques et Comptables": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "institus Africain des enseignements secondaires": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Institut Universitaire des Grandes École des tropiques (IUGET)": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "IPPM": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISAMET": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISGA ISICO": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISIG": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISIM": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISMA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISMA RTM": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "IST UCAC": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISTAMA": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "ISTM École": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "IVAN Bilingual Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Kathy Nursery and Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "l'aubain": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "La Bergeronette Bilingue": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ladybird English Primary School Bassa": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Le Bambina": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Le Fleuron": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Les Laborieux GSPMB": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Manna Bilingual School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Marine Marchande": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Memory Bilingual Nursery and Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Monde-Uni Bilingual School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Mount Sinai Anglo-Saxon Nursary and Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Mount Zion Bilingual Nursery Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "New Hope School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ngounou school": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Nouveau Espoir": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Nouvelle Expression": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Nursery and Primary Annex St. Gerard": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Nursery and Primary Schools": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Peuple Nouveau": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "PLATUS Auto-école": { "categorie": "Éducation, recherche et formation", "sousCategorie": "Auto-écoles et formation à la conduite" },
        "Pneu Classical English School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "PriVATE PRIMARY SCHOOL CLAIQUE LA JUVENILE": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Prosperity Bilingual Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Renaissance Bilingual School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Rondpoint Ecole Publique": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Russia International school": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "School day Care": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Séminaire Saint Paul de Nylon": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Seven Intel": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "SHALOM Complex EMPB": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Sikati": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Step By Step school": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "UNIVERSEL Bilingual Nursery and Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Valle Bilingual Nursery and Primary School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Youpwe Bilingual School": {"categorie":"Éducation, recherche et formation","sousCategorie":"Enseignement préscolaire et primaire"},
        "Ad Lucem Hospital Logbessou": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Africa Pharmacy": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Alpha Clinical Health Centre Mambanda": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Cabinet Biomédical Adonaï": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Cabinet de Soins Médicaux": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Cabinet de Soins Médicaux l'Expérience": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Cabinet Dentaire": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Cabinet medical chinois": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Cabinet Médical Chinois Accupunture-Massage": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Camaco CNC": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre cabinet de soins Elim": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de District de Bangais": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Pneumo Physiologie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Aprosap Bonaberi": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Catholique Deo Gratias Douala-Boko": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Cité SIC": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé de Japoma": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé de Nylon Dibom II": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Sante de Yassa": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Espoir de Ndobo": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé et Maternité Sainte Thérèse": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Sante Gromes garage": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de sante integre (Chantier)": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Intégré Bonago": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Intégré de Bekoko": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé La Passion": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé La Persévérance": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé La Pitié": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Sante le Compassion de Boko": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Le Flambeau": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé les Glycines": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de santé Libération de Bwadibo": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Médicalisé de Bonendale": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Santé Polyvalent de Boko": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de santé Saint Augustin": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre de Soins de Santé": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Hospitalier": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical Camrail": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Medical d'Arrondissement": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical d'Arrondissement de Bépanda": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical d'Arrondissement de Bonamoussadi": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical d'Arrondissement de Congo": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical de Bessengué": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical de la Gendarmerie de Mboppi": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre médical des capucines": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "centre médical Dikolo": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Medical Islamique de L'union Koumba Bonaberi": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical La Référence": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical la Solidarité": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médical PK13": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "centre medical pour les maldies du ventre": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Medical St Michel": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Medico Social Horizon 2035": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Médico Social La Paix": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Medico-Social Cité SIC": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Centre Neuro-Psychiatrique Sainte Jeanne": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "CERAD": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Chinecam": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinic C2T": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Arc-en-ciel": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Chendjou Joseph": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Chrisma": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique de Chirurgie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique De Gaulle": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique de l'Aéroport": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique de la source": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique de Tchoumba Julienne": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique des Cités": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique des Rameaux": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique l'Oliveraie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique la Bassée": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique La Régénérescence": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Le Berceau": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Louis Pasteur": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Médicale": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Necker": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Picardie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Saint François": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Saint Nicolas": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Clinique Saint Thomas": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "CMA Sodiko": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Deido Pharmacy": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Diet santé": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Dispensaire et Maternité Sainte Rita": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Dispensaire Mission catholique": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Dispensaire Pouis Pasteur Annexe PK 9": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Dispensaire St. Luc": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Djakoume Phamacy": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Evergreen": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Fondation Médicale": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Fondation Medicale Ad Lucem": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Fondation Médicale Sarah Eboumbou": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Fondation médicale Zaina": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Fortune Clinic": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Grande Cœur Pharmacie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hallelujah Clinic": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Ad Lucem de Bali": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Catholique Notre Dame de l'Amour": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital de Bonamoussadi": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital de cardiologie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital de District de Bonassama": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital de District de Deido": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital De District de la Cité des palmiers": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital de District de Logbaba": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital de District de New Bell": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital de District de Nylon": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital des soeurs": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Général de Douala": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Gynéco-Obstétrique et Pédiatrique de Douala": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Laquintinie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Militaire": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Protestant Bonaberi CEBEC": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Protestant Cité SIC": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Hôpital Santa Héléna": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "La Concorde": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "La Croissanterie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "La Providence": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Laborex": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Léproserie de La Dibamba": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "louxia pharmacie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Maternité Saint Paul de Nylon": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Mboalal": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Mboppi Baptist Hospital": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "MINSANTE": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Nkomba Mambanda Phamarcy": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Nouveau pharmacie d'Akwa": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Novel Medical Center": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Orphelinat Main dans la Main": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "PAD Centre Medico-Social": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "People's pharmacy PK 8": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Phamacie de l'Amour": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Phamacie de l'Horizon": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Akwa-Nord": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Axiale": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Bell": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "PHARMACIE CARREFOUR PK11": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Carrefour Z": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Bonambappe": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Bonapriso": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Côte": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Douala": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Grace": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de l'Harmonie": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie De La Charité": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de la Garde": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de la Jouvence": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de La République PK14": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de la Rive": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de la trinite": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Logbaba": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Logpom": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Ndobo": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Palmier": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Rocher": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de salen": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie de Yassa": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie des Hopitaux": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie du Boulevard": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie du Pont": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Gabriel": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Joss": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie KD": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Kotto": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie La Concorde": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie La Coupole": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie la patience": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie La Shekinah": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie la Vita": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Lamarine": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Les Merveilles": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Lilias": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Makepe": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Mondial": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie notre dame des victoire": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Nouvelle": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Olympique": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie PK8": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Royale": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Shell": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie Sipen": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacie St Pierre": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacy Cosmos Sante": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacy de Ndog-passi axe-lourd": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacy ESSEC": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacy Gabriel": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacy la Vita Nyalla": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmacy Sante pour tous": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Pharmarcie de la cité des palmiers": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Plateforme de Diagnostic Médical de Douala": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Polyclinique": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Polyclinique Bonanjo": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "polyclinique Chrisma": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Polyclinique Daah Njiabi": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Polyclinique de Poitiers": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Polyclinique Idimed": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Polyclinique Soppo Priso": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Presbyterian Health Center": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Saint Ange": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Saint Padre Pio Hospital": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Team @ Solutions (T@S)": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "UBI PHARM": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "UNHCR": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Wisdom Health Care Center": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Wisdom healthcare center": {"categorie":"Santé et action sanitaire","sousCategorie":"Soins, services médicaux et santé spécialisée"},
        "Ako's": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Alimentation de la Pirogue": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Alimentation Pako": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "BAO": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Barack": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Biscuit line Mboppi": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Bonus": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Brioche Dorée": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Brocante": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Carrefour Casino": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Carrefour Market Ancien Dalip": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Carrefour Market Logpom": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Casino": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Centre commercial Chinois": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "CFAO Equipement": { "categorie": "Commerce et distribution", "sousCategorie": "Vente d’équipements industriels et de matériels professionnels" },
        "China Mall": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "China Mall ancien CCC": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "China Mall pk13": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "COAF": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Complexe Santa Lucia": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Das market": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Délices": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Divkaran": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Domino": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Douala Grand Mall": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "Eco Marché": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "ENTREE MARCHE POULET": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Ets Progrès Plus": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "FABRIQUE DE PAIN": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Fleur de Sel": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "FOKOU SARL": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de matériaux de construction et quincaillerie" },
        "Fruit Cam SARL": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Garmin Store": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de matériel électronique et de navigation" },
        "Grand Mall Douala": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "Groupe Référence SARL": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Guichet Unique des opérations du Commerce Extérieur": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Services publics du commerce extérieur et des douanes" },
        "Home Center": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de meubles et équipements de la maison" },
        "Kadji Square": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "L'Atrium": { "categorie": "Commerce et distribution", "sousCategorie": "Centres commerciaux et équipements professionnels" },
        "La Baguette Française": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Le Bazar de Babenga": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Leader Price": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "LES DELICES": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Magasin": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Magasin Abandonne": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "marché ancien 3 eme level 0": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Central de Douala": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Cité des Palmiers": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Congo": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché de Bonamoussadi": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché de Bonassama": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché du rail Ngwele": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Grand Hangar": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Logpom": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Madagascar": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Mboppi": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Monkam de Ndokoti": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché New Deïdo": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Nkololoun": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Oignon": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché PK10": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché pk12": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché SAKER": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Sandaga": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Marché Tanko": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Melvin plot": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Menoua Bus Agency": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport interurbain et agences de voyages" },
        "Mini Marche chez MADO": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Moulin de France": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "MULTI-SERVICES SARL": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Niki Gros": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Orange": { "categorie": "Télécommunications et numérique", "sousCategorie": "Téléphonie mobile et réseaux de télécommunications" },
        "Petit Marché": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Petit Marché Akwa Nord": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Petit marché Logbaba": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "petit marché nyalla": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Q&J Cameroun SARL": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "restauration Book Shop": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Shopping": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Sipal": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Spar": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Supermarché": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Supermarché KADO": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Supermarché Le Bouquet F.P.": { "categorie": "Commerce et distribution", "sousCategorie": "Supermarchés et grande distribution" },
        "Total": { "categorie": "Commerce et distribution", "sousCategorie": "Commerce de proximité et magasins spécialisés" },
        "TOTAL Grand MALL": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Touristique Express": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport interurbain et agences de voyages" },
        "Vita Shop": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Vitashop/Generfop": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "World's Cars Industry": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de véhicules automobiles et pièces détachées" },
        "Zapror": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Zepol": {"categorie":"Commerce et distribution","sousCategorie":"Marchés et commerce de gros"},
        "Asobo bakery 1": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Belavie Ndokoti": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie d'Akwa": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "boulangerie jeska": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Lycee": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Mado": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Meno": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Ndogpassi 3": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Pâtisserie de Malangue": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Patisserie Exclusive Mambanda": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Patricia": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Rico": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Saker Akwa": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Saker PK 10": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie St Joseph": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulangerie Zepol": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Douala Square": {"categorie":"Commerce et distribution","sousCategorie":"Supermarchés et grande distribution"},
        "GLACIER DOUCEUR BIO": {"categorie":"Commerce et distribution","sousCategorie":"Supermarchés et grande distribution"},
        "Sorepco": {"categorie":"Commerce et distribution","sousCategorie":"Supermarchés et grande distribution"},
        "Sorepco S.A - agence de Ndoppassi 3": {"categorie":"Commerce et distribution","sousCategorie":"Supermarchés et grande distribution"},
        "street beignets": {"categorie":"Commerce et distribution","sousCategorie":"Supermarchés et grande distribution"},
        "Afrigaz": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "agence ENEO": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Alpha oil": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "AMT Oil Base": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Bloc Sonel": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Cameroon Water Utilities Corporation (Camwater)": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Camgaz": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Camwater (Bâtiment Annexe)": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Camwater agence de Deido": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Camwater Batiment Annexe 2": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Citizen's Oil": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Complex-Oil": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Delta Petroleum": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Direction ENEO": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "ENEO": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "EUROIL": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "FME gaz": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Green Oil": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "L'Etoile Club": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Motel Étoile": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Neptune Oil": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Oilibya Bonamoussadi": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Oilibya Bonapriso": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Oilibya Ndokoti": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Petroleum": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Petrolex Bojongo": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Rata Petroleum": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "SOCAMIT OIL": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Station service Blessing": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Station service CITIZEN": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Station servixe First oil": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Unité de production de gaz naturel de Ndogpassi": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Water tower Bonabéri": {"categorie":"Énergie, eau et environnement","sousCategorie":"Distribution de carburants et stations-service"},
        "Aéroport international de Douala": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Agence de voyage Papa Ngassi": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Ancien Aéroport": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Autoroute de l'Aviation": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Avenir Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Avenue du Docteur Jamot (N° 1.407)": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Avenue du Géneral de Gaulle(N°1.051)": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Avenue Japoma": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Boulangerie de la Gare": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Boulevard de l'Unité": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Boulevard de la Liberté": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Brussels Airlines": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "buca voyage Douala": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "BUCAVOYAGES": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "CAMAIRCO": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Campost": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Campost Akwa": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Camrad Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Centre des imports bonaberi": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Danye voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Destiny Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Direction Générale Port Autonome de Douala": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Douala International Airport": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Eglise Catholique Omnisport": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises catholiques et paroisses" },
        "Eminence Voyages": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Feric Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "FineXs Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "First African Logistics": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Gare Routière de Bonaberi": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Gare Routière de Mboppi": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Gare routière de Yapaki": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Gare Routière Touristique": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "General express voyages Douala": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Général Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "General Voyages": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Global Cargo": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Global voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Hotel Le Sportif": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Hotel Porte Maillot": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Hotel Sportif Bassa VIP": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Hunter Sgare": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "JM Travels": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Jully Voyages": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Kenya airways": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Mens Travels": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "MINPOSTEL": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Nouvel Aéroport": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "nouvelle route": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Pacific Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Poste téléphonique": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Princesse voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rondpoint Omnisport": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Route Camp Yabassi": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Route de Japoma": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Route Logbaba-cité des Palmiers": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 1.790": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 4.014": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 4.135": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 4.201": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 4.546": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 4.649": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 4.656": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue 4.676": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Rue de Deido Bassa(N°1.878)": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Sénégal Airlines": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Street into scolaire bilingue Celine New Town aeroport": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "The true Church of God Cameroon": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises chrétiennes et lieux de culte locaux" },
        "The True Church of God Mambanda": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises chrétiennes et lieux de culte locaux" },
        "TOTAL Aéroport Dla": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Gare Bassa": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Trans Universel Voyages": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Transcam Voyage": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Transporteurs Kousseri": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Trésor Voyages": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "True Church of God": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises chrétiennes et lieux de culte locaux" },
        "Y.M Transit": {"categorie":"Transport, voyages et logistique","sousCategorie":"Transport, gares et mobilité"},
        "Affaires Maritimes": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Agence DHL": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Messagerie, fret express et livraison" },
        "Ancienne Chefferie Bomono-ba-Mbengue 1": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Bar Ambassade Tshu fong": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Bars, lounges et vie nocturne" },
        "Bet X Building": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Campus France Douala": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "CAMTEL Cameroon": { "categorie": "Télécommunications et numérique", "sousCategorie": "Téléphonie fixe, mobile et réseaux de télécommunications" },
        "CAMTEL head office": { "categorie": "Télécommunications et numérique", "sousCategorie": "Téléphonie fixe, mobile et réseaux de télécommunications" },
        "CARBAP": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Centre d'Etat Civil spécial": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Centre des affaires maritimes": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "centre état civil": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Centre Spécial d'État Civil d'Akwa Nord": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chambre d'Agriculture": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chambre de Commerce": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie de Babenga": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie de Bekoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie de Biendende": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie de Bomono-ba-Jedou": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie de Bonadinde": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie de Japoma": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie de Njouki": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie Dikolo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie du wouri": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie Jombe de Bomono ba Mbengue 1": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie Ndoghem": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie Ngwelle": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie Nkone": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie Traditionnelle Nyalla": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Chefferie Yapaki": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "CNPS": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "CNPS Direction Littoral Sud-Ouest": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Consulat d'Espagne": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Consulat du Canada": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Consulat du Congo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Consulat général de France": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Consulat Honoraire de Russie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Consulate of Mali": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Council": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Etat Civil": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Fanhi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Finauges Consulting": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "GICAM": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Information Department for Customs": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Kenny Ship Ministry": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Kribi Power Developpement Company": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Production d’électricité et centrales thermiques" },
        "MAETUR": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Mairie de Douala 1er": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Mairie de Douala 5": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "mairie douala 5 eme": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MINASS MINPROFF": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MINCOM": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MINDAF": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MINFOF": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Ministere de L'autel familial de Priere Mambanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MINISTÈRE DE L'ÉDUCATION DE BASE": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Ministere de la Jeunesse et de L'education civique": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MINJEUNE": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MINTSS": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "MTN Cameroon Head Office": { "categorie": "Télécommunications et numérique", "sousCategorie": "Téléphonie mobile et réseaux de télécommunications" },
        "nexttel office": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Nigeria Consulate": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Nigerian Consulate": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "perception de douala 5eme": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "RDPC": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Recette municipale Douala 3ème": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Services du Gouverneur": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Sous Préfecture Douala IV": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Trésorerie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Voirie Municipale Douala": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "Cristal Water": {"categorie":"Énergie, eau et environnement","sousCategorie":"Eau, assainissement et services hydrauliques"},
        "Mamiwater": {"categorie":"Énergie, eau et environnement","sousCategorie":"Eau, assainissement et services hydrauliques"},
        "Traitement des eaux": {"categorie":"Énergie, eau et environnement","sousCategorie":"Eau, assainissement et services hydrauliques"},
        "1.832": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "4ème Rue": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Africa Trucks": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de véhicules automobiles et pièces détachées" },
        "African Union Base": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Africatrucks": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de véhicules automobiles et pièces détachées" },
        "Afrique Construction Sarl": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Construction et travaux publics" },
        "AGFISA": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Air France": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport aérien et compagnies aériennes" },
        "Alpicam": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation industrielle du bois et sciage" },
        "Alpicam - Grumcam": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation industrielle du bois et sciage" },
        "Apilcam": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation industrielle du bois et sciage" },
        "Asea Brown Boveri": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Équipements électriques et automatismes industriels" },
        "Asquini Encorda": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Astral": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Atelier Polyvalent": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "ATS Truck Solution": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Services et solutions pour véhicules industriels" },
        "Axe Centrale Douala-Edea": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Routes et infrastructures de transport" },
        "Azur": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de savons, détergents et huiles végétales" },
        "Bansoua Grand ouest Express": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport interurbain et agences de voyages" },
        "Batoula": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de produits plastiques, emballages et articles de literie" },
        "Belgocam": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication et distribution d’aliments et intrants d’élevage" },
        "Blessing": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Bocom Direction Générale": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Bocom Mambanda": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "bocom Missoké": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Brasserie Guinness": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "CAFCO SARL": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "CAMACO": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Stockage et entreposage de produits agricoles et de cacao" },
        "Camco Equipement": { "categorie": "Commerce et distribution", "sousCategorie": "Vente d’équipements industriels et de matériels professionnels" },
        "Cameix": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Menuiserie industrielle et fabrication de meubles" },
        "Camerounaise Des Eaux": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Production et distribution d'eau potable" },
        "Camlait": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "camoco service": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Carrière de sable": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Extraction de matériaux de construction et carrières" },
        "CEB": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Sciage, menuiserie et fabrication de meubles en bois" },
        "CEIBA": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport aérien et compagnies aériennes" },
        "Centrale thermique de Logbaba": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Production d’électricité et centrales thermiques" },
        "Centrale thermique de Logbaba II": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Production d’électricité et centrales thermiques" },
        "Cerima": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Charlise Distrans Sarl": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "CHIMICAM": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie chimique et produits industriels" },
        "Cimencam": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de ciment et matériaux de construction" },
        "CMTS": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Construction métallique, chaudronnerie et tuyauterie" },
        "Codilait S.A.": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "Colgate Palmolive": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de produits d’hygiène et d’entretien" },
        "Cometal": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Construction métallique et transformation des métaux" },
        "Complexe Industriel du Littoral": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Continu Sprint": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "CPI(CCIMA)": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Organismes consulaires et promotion économique" },
        "Dibamba": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Cours d’eau et plans d’eau" },
        "Douala Bessengué": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Douala-Bafoussam": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Routes et infrastructures de transport" },
        "Échangeur de Békoko": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Routes et infrastructures de transport" },
        "ECOGREEN": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Collecte, tri et recyclage des déchets" },
        "EDDJO Multiservice": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "ENEM": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Fabricalum": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de produits en aluminium et menuiserie métallique" },
        "Fabrique de Carreaux": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de matériaux de construction" },
        "Fabrique de parpaings et autres": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de matériaux de construction" },
        "Fabrique de pavés": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de matériaux de construction" },
        "Fabrique parpaing": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de matériaux de construction" },
        "Fimex International": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de produits phytosanitaires et intrants agricoles" },
        "Fin goudron Mbangue": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Routes et repères routiers" },
        "Finex": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport interurbain et agences de voyages" },
        "fonctaine": { "categorie": "Loisirs, sport et espaces verts", "sousCategorie": "Fontaines et aménagements urbains" },
        "Fortune Industrie": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "G.M.C": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Garanti Express": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport interurbain et agences de voyages" },
        "GÉNÉRAL EXPRESS": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport interurbain et agences de voyages" },
        "Home-Ateliers": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Ateliers de fabrication et artisanat" },
        "Hydrac S.A.": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Hysacam": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Collecte des déchets, assainissement et propreté urbaine" },
        "IBC": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Imprimerie Graphic SARL": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Imprimerie et arts graphiques" },
        "Imprimerie Indigo": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Imprimerie et arts graphiques" },
        "ISAS (Industrial Solutions & Automation Services)": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Automatisation et maintenance des installations industrielles" },
        "Javina": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "Jc Lobe": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "L'atelier": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Ateliers de fabrication et artisanat" },
        "Lana Bio Cosmetics": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication de produits cosmétiques" },
        "Libois Meuble Service": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Menuiserie et fabrication de meubles" },
        "Logbaba": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Louis Dreyfus commodites": { "categorie": "Commerce et distribution", "sousCategorie": "Négoce et commerce de matières premières agricoles" },
        "Louis Dreyfus Commodities": { "categorie": "Commerce et distribution", "sousCategorie": "Négoce et commerce de matières premières agricoles" },
        "Loxea": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Location de véhicules et gestion de flotte" },
        "Mayor": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Raffinage d’huile de palme et fabrication de savons" },
        "Mecanik SARL": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Mécanique, réparation et maintenance industrielle" },
        "Menuiserie de confiance": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Menuiserie et fabrication de meubles" },
        "MINEFOP": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Administrations et services publics" },
        "MRS Cité des Palmiers": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "MRS Manga Bell": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "MRS Ndokoti": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "MRS Nkololoun": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Multiprint": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Imprimerie et arts graphiques" },
        "Nestlé": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "Nittocol": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Nosuca": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "OK Plast Cam": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation des matières plastiques" },
        "OLAMCAM": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "PALMRAPH": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation des huiles végétales" },
        "PAMRAF": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation des huiles végétales" },
        "Panzani": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "Passerelle": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Ponts et ouvrages de franchissement" },
        "Pont Ferroviaire du Wouri": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Ponts et ouvrages de franchissement" },
        "PPSM": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Importation et soutage de produits pétroliers" },
        "Premier Pont du Wouri": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Ponts et ouvrages de franchissement" },
        "Presidential Pavillion": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Espaces événementiels et salles de réception" },
        "Primo": { "categorie": "Commerce et distribution", "sousCategorie": "Vente d’équipements industriels et de matériels professionnels" },
        "Producam S.A.": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation du cacao et commercialisation de produits dérivés" },
        "Production d'Huile de Palmiste": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation des huiles végétales" },
        "Quai de la Marine(N°1.031)": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Infrastructures portuaires et quais" },
        "Queen Fish Cameroon S.A.": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation et conservation des produits de la pêche" },
        "Rond point": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Rond-Point Maetur": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Ruellle": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "RwandAir": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport aérien et compagnies aériennes" },
        "SAFCA": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "SAGRI": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "SAGRI (SOACAM agro industrie)": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "Saves SARL": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "SIC CACAO": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation du cacao et produits dérivés" },
        "SICA": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication d’emballages plastiques et de produits industriels" },
        "Siencam SARL": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Exploitation forestière et transformation du bois" },
        "Sincatex S.A.": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie textile et transformation des fibres" },
        "SITRAB CAM": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Meunerie et fabrication de farine de blé" },
        "SITRABCAM": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Meunerie et fabrication de farine de blé" },
        "Sitrasel": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Production et transformation du sel alimentaire" },
        "Socadis": { "categorie": "Commerce et distribution", "sousCategorie": "Commerce de gros et distribution de marchandises" },
        "Socamat S.A.": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de matériaux de construction et quincaillerie" },
        "Socamit": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Société AMD Sarl": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Societé Bati Express": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Construction et travaux publics" },
        "Société Camerounaise de Raffinage": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Raffinage et transformation de produits pétroliers" },
        "Société de Développement et d'Exploitation des Productions Animales": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Production et transformation de produits d’origine animale" },
        "SOGEA-SATOM": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Construction et travaux publics" },
        "SOPROICAM": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et transformation agricole" },
        "Soticam": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et boissons" },
        "SOTRADI SA": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Source du Pays": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie des eaux, boissons et produits alimentaires" },
        "Starmedium": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "STATION BLESSING YAPAKI": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Station Neptune": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Stihl CAMCI": { "categorie": "Commerce et distribution", "sousCategorie": "Vente d’outillage et d’équipements professionnels" },
        "Sumoca": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de véhicules et équipements automobiles" },
        "TOTAL Beedi": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Besseke": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bessengué": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bojongo": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bonalembé": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bonamoudourou": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bonamoussadi 1": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bonamoussadi 2": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bonateki 2": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Cité des Palmiers": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Cité SIC": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Total Energies": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Total Indépendance": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Independence": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Jomat": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Kassalafam": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Total Koch": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Laquintinie": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Logbaba": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL MAGZI Dla": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Manga Bell": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Mbanga Bakoko": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Total Ndokoti": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Neuilly 2": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Ngodi": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Njo Njo": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Total Njoh Njoh": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Total Palmiers": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Total PK12": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Président": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Réunification": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Wouri 1": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Wouri 2": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TPM S.A": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Services de transport et logistique" },
        "Tractafric Motors": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de véhicules automobiles et pièces détachées" },
        "Tradex Ndokoti": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Tropik Industries": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Usine Cicam": {"categorie":"Industrie, BTP et artisanat","sousCategorie":"Industrie, production et ateliers"},
        "Usine SIC-CACAO": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Transformation du cacao et produits dérivés" },
        "Vision Energy": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Solutions et équipements énergétiques" },
        "Zone Industrielle": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Zones industrielles et parcs d’activités" },
        "Zone Industrielle de Bassa": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Zones industrielles et parcs d’activités" },
        "Baie Modéaka": {"categorie":"Énergie, eau et environnement","sousCategorie":"Cours d’eau et plans d’eau"},
        "Bano Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Black Note": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Bars, lounges et vie nocturne" },
        "Bombay Masala": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Restaurants et restauration" },
        "Bwang Beach": { "categorie": "Loisirs, sport et espaces verts", "sousCategorie": "Plages et espaces de baignade" },
        "Chicago Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Crique Olga": {"categorie":"Énergie, eau et environnement","sousCategorie":"Cours d’eau et plans d’eau"},
        "Disney Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Djeuga palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Foprolux Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Juice Place Mboppi": { "categorie": "Commerce et distribution", "sousCategorie": "Commerce de proximité et magasins spécialisés" },
        "Laguna Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "NkolMbong PK21 Place HM": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Number One Creek": {"categorie":"Énergie, eau et environnement","sousCategorie":"Cours d’eau et plans d’eau"},
        "Number Two Creek": {"categorie":"Énergie, eau et environnement","sousCategorie":"Cours d’eau et plans d’eau"},
        "Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Place de Dakar": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Place de l'Indépendance": { "categorie": "Loisirs, sport et espaces verts", "sousCategorie": "Places publiques, parcs et espaces de rassemblement" },
        "Place des Lions Indomptables": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Patrimoine et sites touristiques" },
        "Place du Défilé": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Place du Gouvernement": { "categorie": "Loisirs, sport et espaces verts", "sousCategorie": "Places publiques, parcs et espaces de rassemblement" },
        "Place du Président Ahmadou Ahidjo": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Quartiers et repères territoriaux" },
        "Prestige london beach": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Bars, lounges et vie nocturne" },
        "Rivière Antoine": {"categorie":"Énergie, eau et environnement","sousCategorie":"Cours d’eau et plans d’eau"},
        "Rivière des chargeurs": {"categorie":"Énergie, eau et environnement","sousCategorie":"Cours d’eau et plans d’eau"},
        "Royal Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Serena Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Wouri": {"categorie":"Énergie, eau et environnement","sousCategorie":"Cours d’eau et plans d’eau"},
        "Adamaoua Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Akena City Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Auberge Welcome": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Authentica Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Beauséjour Mirabel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Best Western Plus": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Canovas Prestige": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Capitol Hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Casyan Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Cela hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Denver Plaza": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "DK Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Dream Palace Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Emilia Hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Eva Hotel pk8": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Fali Concorde Hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Faya Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Gasland Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hila hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Amities": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Augusta": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Barcelone": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Beau Rivage": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "hotel belavie": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Bijoux": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Bonambappe": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Campagne": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Carington": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Clichy Atlantic": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel de France": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Déborah": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel DORIS": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel du Plateau": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel du Rail": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Ellisam": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Joanes": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Jonavi": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Kampa": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel KDV": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Krystal Palace": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel la Cachette": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel La Côte": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel La Falaise Bonapriso": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Le Bien": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel le Boa": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel le Ghope": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel le Ndé": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel le Select": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Le Sentier": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Le Temps": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel l’Oubangui": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Madiba": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Maillot": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel MAJOR": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Man": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Manengole": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Maxim's de Paris": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Mbanya": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Nanfan's": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Nanfang’s": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Neupateng": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Ngoute": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Pacific": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Peninsula Plaza": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Piano": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "hôtel président": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Prince de Galles": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Royal": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel saint James": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hôtel Santa Barbara": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Sawa": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Sial": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Sky": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Tchero": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotel Yangs": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Hotels la Falaise": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Ibis": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Jet Hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "K Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "kremlin hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Le Château": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Le Lido": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Le Mogapole": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Le Plessis Trévise": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Lewat Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Liberté Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Lively Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Mambanda City": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Manengouba": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "MELROSE PALACE MOTEL": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Metro Motel Mambanda": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Miami Motel Bonaberi": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Mondial Hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Motel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Motel Kemat": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Motel Lina Palace": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Motel Neupateng Plus": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Noubou Hôtel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "ONOMO Hotel Douala": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Opium Paradise": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Pente Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Planet Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Procure - Centre d'accueil missionnaire": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Pullmann Douala Rabingha": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Résidence La Falaise": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Residence La Reine": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Résidence Maria Coretti": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Royal Oaks residence": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Ruccotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Safana": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Saffana Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Seamen's Mission": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Serena Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Somatel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Star Land Hotel": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Twin Motel Kansas City Ndogpassi 3": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Vallée des Princes": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "Vallée des Rois": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Hôtels et établissements d’hébergement"},
        "5 Fourchettes": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "A la Broche": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Alfarado": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "BISTRO ET GRILLADE": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Cafe- Resto": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Chez Caly": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "chez Khadjidja": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Chez Marco": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Cofee House": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Complexe la CHALICE": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Cyber Cafe Computer Age": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Cyber Cafe Koumba": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Davina snack bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Divine la Grace": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Dubai snack": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Eden Food": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Friend Foods": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "GMAIA Restaurant": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Greed&Garden": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Holywood Bar restaurant Garage": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Internet Cafe": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "JC Rôtisserie": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "JOMIDI": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "K-Fast": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Kadji ok food": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "KMC": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "L'Ovalie": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "La Baleine": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "La Baleine Bleue": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "La Bodega": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "La Congolaise": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "La cour Suprême": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "La Fourchette d'Or": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "La Ruche": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Bistrot": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Fouquet": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Golf Snack Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Grilladin": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Keurtis": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Kevazingo Snack Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Mozart Snack bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Ndomba": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Palais": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Paqubot": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Paquebot": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Pekin Plus": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "le Pouc'Key": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Speed Snack Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Spoon": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Le Tournebroche": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Les Merveilles Plus": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Les Palétuviers": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Libanais snack club": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "LMD": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Maison H coffee": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "maison solaire": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Majestic": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Makala party": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Mama Africa": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Mediterranée": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Monogram": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "New foods": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Nors Seafood Restaurant": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "O'GoodFood": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "OK Foods": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Okinawa": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "O’porc": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Paul": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Pizza Hut": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Planete Njeka Snack Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Poisson braisé Laquintini": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Réfectoire Ucac-Icam": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Restaurant de Rue": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Restaurant LAURA": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Restaurant Moderne": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Restaurant queen delice": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "restaurant toton samy": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Safari": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Saga Africa": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Salle de fête": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "SERVICE PLUS": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Snack bar la différence": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Snack Bar Yassa": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Socafer": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "T-Point Café": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Tchop et Yamo": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Tchop Space": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Thai restaurant": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "The Mouth Garden": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "The Sky Lounge and Restaurant": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "TonTon Samy": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Tourne dos madame GABANE": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "White House": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Restaurants et restauration"},
        "Ambassador Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Bebop": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Bottle Dance Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Complexe Casyan": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Douala Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Equinox Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Escale Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Hong Kong City": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Ibiza Club": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "L'Olympia": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "La Folie Douce": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Las Vegas VIP": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Le BAO": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Mama mia Lounge": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "New Eldorado vip bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "OPIUM LOUNGE": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Rendez-Vous Bar Dancing": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Rocks Bar": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "SUN CITY": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "Therapy Lounge": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "ZION LUV": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Bars, lounges et vie nocturne"},
        "CanalOlympia Bessengué": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Castel Hall": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Doual'Art": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Foyer Touristique et Culturel de Bwadibo": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Genesis Cinema": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "L'Eden": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Musée Maritime": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Omnisport Cine Plaza": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Palais de la Culture Sawa": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Salle des Fête": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Salle des Fêtes d'Akwa": {"categorie":"Médias, culture et communication","sousCategorie":"Culture, cinéma et bibliothèques"},
        "Ancien Hôpital Général": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "Ancien hôpital général de Douala": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "Ancien Palais des Rois Bell": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "Ancien Siège Woermann Linie": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "la Nouvelle Liberté": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "Sud-Obelisk": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "Unknown Soldier": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "Villa Mandessi Bell": {"categorie":"Tourisme, hôtellerie et restauration","sousCategorie":"Patrimoine et sites touristiques"},
        "Cimetière Bojongo": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière d'Akwa Nord": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Beach": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Bomono ba-gedou": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Bomono Baguegue 1": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Bonendale": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Deido": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Mabanda": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Ndogsimbi": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Ndokoti": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de New Bell": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière de Ngodi": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière du Bois des Singes": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière Logbessou": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "Cimetière Municipal": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "ESSANGUI Hélène": {"categorie":"Services funéraires et lieux de mémoire","sousCategorie":"Services funéraires et cimetières"},
        "\"EPC, Eglise Presbyterienne du Cameroun\"": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises presbytériennes et réformées" },
        "Baptist Church Ndobo": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Baptist Church Ndogpassi 3": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Carrefour Deux Eglises": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Cathédrale St. Pierre et St. Paul": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Catholic Church Mambanda": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Catholic Church Sodiko": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Chapelle de l'EELC Douala Rédemption": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Chapelle St Archange Raphael Sodiko": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Chapelle Ucac-Icam": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "chez les Nguefack cmci": { "categorie": "Religion et lieux de culte", "sousCategorie": "Communautés chrétiennes évangéliques" },
        "EEC Cité Berge": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises protestantes et évangéliques" },
        "Eglise Catholique Boko": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Eglise Catholique de Newtown": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises catholiques et paroisses" },
        "Eglise Catholique de Yato": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Église catholique ngwele": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises catholiques et paroisses" },
        "Eglise Catholique Pk 11": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Eglise de Bonalembé": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises chrétiennes et lieux de culte locaux" },
        "Église de washington": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises chrétiennes et lieux de culte locaux" },
        "Eglise évangélique de Deido": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Église Évangélique de Makepe": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Eglise Evangelique du Cameroun Bojongo": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises protestantes et évangéliques" },
        "Eglise Evangélique du Cameroun Paroisse de Bwadibo": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Église Nyalla judce": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Eglise Presbyterienne du Cameroon PK 8": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Église Presbytérienne Ndobo": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Église Saint-Constantin et Sainte-Hélène": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "EPC Paroisse Manogla pk 10": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Full Gospel Mission Church de Mabanda St Richard qautier": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Mission Catholique de Bomono-ba-Jedou": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Mosqué de Ndobo": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Mosque Ndobo": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Mosquée Bilal": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Mosquée Centrale": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Mosquée Fadil": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Notre Dame des 7 Douleurs": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises catholiques et paroisses" },
        "Paroisse Antioche Bonamoussadi": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Paroisse de New Bell 1": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Paroisse Saint Michel": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Paroisse St Francois Xavier d'Oyack": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Presbytarian Church Ndobo": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Presbyterian Church Bonabéri": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Saint Gregory the Great parish": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Saint Paul de Nylon": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Saint Simon De Kondi": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Salle de Royaume de Temoins de Jehovah": { "categorie": "Religion et lieux de culte", "sousCategorie": "Salles du Royaume des Témoins de Jéhovah" },
        "Street into Mission Evangelique vie et paix du Cameroon": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Temple du Centenaire": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "U.E.B.C Church Mambanda": {"categorie":"Religion et lieux de culte","sousCategorie":"Églises, paroisses et communautés religieuses"},
        "Zion Baptist Church": { "categorie": "Religion et lieux de culte", "sousCategorie": "Églises baptistes et évangéliques" },
        "Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Akwa Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Ancien Dalip": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ange Raphael": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ba Djérou": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ba Mbengué 1": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ba Mbengué 2": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Babenga": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Babylone": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bakoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bali": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bangue": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bayis": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Beedi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Békoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Békouma": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bépanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bepele": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Besseke": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bessengue": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bete Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Biendendé": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bikoro": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Billonguè": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bilola": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "BM makepe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bois des Singes": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bojongo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bolondo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bomkoul": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonaberi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "BONABERIE GENERAL": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonadindé": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonadiwoto": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonadouma": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonadouma II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonadoumbe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonagang": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonajinje": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonamatoumbe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonambape": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonambwasse": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonaminkano": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonamouang": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonamoudourou": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonamoussadi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonamoussadi Village": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonamoussongo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonamouti": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonangando": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonangang": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonanjo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonanloka": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonantone": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonapriso": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonateki": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonatene": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonendale 1": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonendale 2": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonewonda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bonlangerie Belavie Agence de Nyalla": { "categorie": "Commerce et distribution", "sousCategorie": "Boulangeries et pâtisseries" },
        "Brazzaville": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "BRIGARDE BONABERIE II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Buea I": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bwadibo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Bwapé": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Camp Yabassi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour 3 Baham": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Alhadji": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Alphonse": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Amacam": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Andem": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Baobab": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Basson": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Block 7": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour bon blanc": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Bonabassem": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour BP Cité": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Casmando": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour CCC": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Chicago": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Chico": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour de Garage": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour de l'Air": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Deido Plage": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Dernier Poteau": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour des ruelles": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Espoir": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Eto'o": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Etoo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Express": { "categorie": "Commerce et distribution", "sousCategorie": "Commerce de proximité et magasins spécialisés" },
        "Carrefour Fraternité": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Garden logbaba": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour grand towoh": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "carrefour haute tension": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour KM": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour La Manne": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Lycée de Makepe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Menoserie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Ndokoti": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Nelson Mandela": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Ngann Yonn": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Nyalla Rail": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Patrick Boma": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Safari": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Saint Nicolas": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Sodiko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Soudanaise": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Tiff": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Tonnerre": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Tunnel Logbaba": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Yassa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Carrefour Yoro Joss": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "CCA Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "CEGET Bilingue de Bonaberi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Centrale Thermique de Yassa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Centrale thermique de Yassa-Dibamba": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Centre de l'Artisanat Feminin d'AKWA CARFEM": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Centre Multifonction de Bepanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Cercle Municipal de Bonaberi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "CETIC de DOUALA AKWA": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Cité des agents de maitrise (SOCAPALM)": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Cité Des Palmiers": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Cité SIC": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Clavio Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Club Nautique Marina 2000": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "CNPS BONABERI": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "COGENI Agence Village": { "categorie": "Services professionnels et conseil", "sousCategorie": "Bureaux d’entreprise et agences de services" },
        "Congo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Dahomey": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Deido Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Denver": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Dibombari": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Didom II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Djébalé": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Djouki": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Dogué": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Domaine Universitaire": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Dongo I": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Dongo II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Enclave de Souelaba-Mbiako": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Enongo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Entrée Cité de la Paix": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Epaka I": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Epaka II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Epassi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "EPMB MAKÉPÉ MATURITÉ": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ewoulo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Feu Rouge Bessengué": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Garde-fou": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Gendamerie de Yassa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Grand Hangar": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Île Djebale": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Île Manoka": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Immeuble CHOUPO": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Japoma": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Kambo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Kengué": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "KM 6": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Kombo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Koo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Koto": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Koumassi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "La Falaise Bonanjo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Le Majestic Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Le Majestic d'Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Lendi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Lobe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Logbessou I": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Logbessou II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Logbessou Pk.14": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Logements sociaux de Mbanga Bakoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Logpom": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mabanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Madagascar": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Makepe II Bonamoussadi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Makepe II Yonyong": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Makepe Palace": { "categorie": "Tourisme, hôtellerie et restauration", "sousCategorie": "Hôtels et établissements d’hébergement" },
        "Malangue": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mapa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Massoumbou - Chantiers": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Massoumbou Carrefour": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Matanda Massadi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mbambou": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mbandé": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mbanga Bakoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mbokoto": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mbongo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mboumboulang": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Missipi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mokake": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Moudimapondji": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Moukala Tanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Moukouké I": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Moukouké II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Moulanga": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Mpandjo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "MRS Village": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Ndobo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndogbati": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndogbong": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndoghégdjong": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndogmbe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndogpassi III": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndogsimbi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndokoti": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ndonga": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "New Bell": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "New Deido": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ngangue": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ngodi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ngodi Bakoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ngoma": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Ngwele": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nkolmbong": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nkolminta": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nkololoun": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nkomba": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nkondjock": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nkondjok": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nkongbong": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nyalla Bassa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nyalla Etrangers": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nyanga Kombo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nyangadou": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nylon": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Nyonang": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Orphelinat St. Jean de DEIDO": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Oyak": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Pindo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Piti Dibamba": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "PK8": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Pointe Docteur": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Pointe Olga": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Pont Noir": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Pont Routier du Wouri vers Deido": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Pont sur le Wouri vers Bonaberi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Prince Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Quatre étages": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Résidence A3 Maire de Dibombari": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Résidences CHOUPO": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rhône Poulenc Maképé": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Roi Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rond Point 4": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rond Point BP Cité": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rond Point Colonel Ndi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rond-Point de Deido": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint 1 to 1": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Américaine": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Bépanda Ambiance": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Bépanda An 2000": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Bon Fils": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Boulangerie de la Paix": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Dakar": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Le Pauvre": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Lycée Bépanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint OK Pressing": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Rondpoint Sans Kalicon": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Sainte Monique de Maképe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Saker Bali": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Shell Village": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Sissio": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Société Générale Cameroun Bali": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Sodiko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Songbikako": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Songué": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Souélaba": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "TEXPPO - Bonamoussadi - Carrefour Maçon": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "The White House Akwa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Tongo-Bassa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Total Akwa": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Bepanda Yoyong": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Carrefour Z": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Logpom": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Maképé": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL Ndogpassi": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "TOTAL PK 12": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Tourne dos Bonanjo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Tradex MAKEPE": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "Tradex Yassa": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et stations-service" },
        "UAT compagnie Bonaberie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "UBA Akwa": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Vallée Bessengué": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Village": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Village 3": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Village 4": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Village 5": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Village Artisanal Régional de Douala": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Village I": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Washington": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Yansoki": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Yassa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Yassa Bakoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Yatika": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Yato": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Youmé I": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Youmé II": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Youpwe": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "Zusa Bassa": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Quartiers et repères territoriaux"},
        "General Leclerc": {"categorie":"Commerce et distribution","sousCategorie":"Centres commerciaux et équipements professionnels"},
        "Hôtel de ville Douala IV": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Administrations et services publics"},
        "lotophone": {"categorie":"Télécommunications et numérique","sousCategorie":"Opérateurs télécoms, téléphonie et accès internet"},
        "Arène": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Avenir Futur Pros": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Bowling Lounge": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "chez papa martin": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Club Hippique": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Complexe sportif de Japoma": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Douala Bercy": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Edea Park": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Express Union Stade Omnisport": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Gymnase": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Kadji Sports Academy": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Manège": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc de Bonaloka": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc de jeux": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc des Princes Bell": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc du Kondi": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc du Mbanya": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc du Tongo’a Bassa": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc d’Akwa": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc National de Douala-Edéa": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Parc Source Mbappé": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Piscine de Ndogbong": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Piscine Planete - Djeka": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Piscine Ucac-Icam": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Seamen's Mission swimming pool": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade Bomono ba-gedou": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade Camrail IPD": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "stade Cicam": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade de Bonamoussadi": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade de Japoma": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade de la Réunification": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade de Yapaki": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "stade Diboma pk11": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade Mbappé Léppé": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade Municipal de NGODI": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade Pierre Dominique": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Stade Sonel": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Tennis": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "terrain de Basket Ucac-Icam": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Terrain de football": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Terrain de football Ucac-Icam": {"categorie":"Loisirs, sport et espaces verts","sousCategorie":"Parcs et équipements de loisirs"},
        "Bataillon Akwa Nord": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Bataillon Blindé de Reconnaissance": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Brigade territoriale de Gendarmerie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Camp de Gendarmerie de Mboppi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Camp Militaire": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Camp Militaire de Mbanga Bakoko": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Caserne de Ngodi": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Comissariat du 4éme": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commecarait Mambanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissarait centre Numero 2 de la ville de Douala": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat 13ème": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat Central 4": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat Central Douala IV": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat de Sécurité Publique": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat du 12e": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat du 15e Arrondissement": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat du 8eme": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Commissariat du 9éme": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Gendamerie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Gendarmerie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Gendarmerie de Bépanda": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Gendarmerie de bonaberie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Gendarmerie Nationale Bojongo": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Gendarmerie Nationale Bonendale": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Gendarmerie nationale- Compagnie de bonaberie": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Génie Militaire": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Groupement Mobile d’Intervention N°2": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Manoka prison": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Monument Militaire": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Peloton routier motorisé": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Place Armée de l'Air": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Prison centrale de New Bell": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Rond point Palais de justice Ndokoti": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Rondpoint Petit-Pays": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Tribunal de Première Instance": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Tribunal de Première Instance Douala-Bonabéri": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Tribunal de Première Instance Ndokoti": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "Tribunal Militaire": {"categorie":"Administration, institutions et organismes publics","sousCategorie":"Sécurité, police et justice"},
        "A.C.M.S Company": { "categorie": "Santé et action sanitaire", "sousCategorie": "Promotion de la santé communautaire et prévention" },
        "AIESEC Kamerun": { "categorie": "Services professionnels et conseil", "sousCategorie": "Associations de jeunesse et échanges internationaux" },
        "AKIVAS": { "categorie": "Services professionnels et conseil", "sousCategorie": "Services aux entreprises et prestations spécialisées" },
        "Amicale Chine Cameroun": { "categorie": "Services professionnels et conseil", "sousCategorie": "Immeubles de bureaux et centres d’affaires" },
        "Bureau JPS": { "categorie": "Services professionnels et conseil", "sousCategorie": "Services administratifs et bureautiques" },
        "Bureau Veritas": { "categorie": "Services professionnels et conseil", "sousCategorie": "Inspection, essais, contrôle et certification" },
        "C.D.E SNEC Ndokoti": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Production et distribution d'eau potable" },
        "C.T.T.I Company": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transit et services de transport international" },
        "CAMTEL": { "categorie": "Télécommunications et numérique", "sousCategorie": "Téléphonie fixe, mobile et réseaux de télécommunications" },
        "Camusat": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Construction et maintenance des infrastructures de télécommunications" },
        "CDE": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Production et distribution d'eau potable" },
        "Chelcom cameroun SA": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie chimique et fabrication de produits d’entretien" },
        "Cocimecam": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de motos, cycles et pièces détachées" },
        "CRTV du Littoral": { "categorie": "Médias, culture et communication", "sousCategorie": "Radio, télévision et audiovisuel" },
        "DHL": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Messagerie, fret express et livraison" },
        "Direction Générale CLGG": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Services de transport, transit et logistique" },
        "Direction Générale CNCC": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Promotion du commerce extérieur et du transport maritime" },
        "ENTREE CPRFO FOUNDATION NGOWI EMMANUEL": { "categorie": "Services professionnels et conseil", "sousCategorie": "Fondations et organisations à but non lucratif" },
        "ENTREE IMEUBLE LEADER": { "categorie": "Services professionnels et conseil", "sousCategorie": "Gestion immobilière et immeubles de bureaux" },
        "EPITECH SARL": { "categorie": "Télécommunications et numérique", "sousCategorie": "Services informatiques et solutions numériques" },
        "Ernst & Young": { "categorie": "Services professionnels et conseil", "sousCategorie": "Audit, expertise comptable et conseil fiscal" },
        "ERTC": { "categorie": "Services professionnels et conseil", "sousCategorie": "Formation professionnelle et conseil technique" },
        "FNC consulting": { "categorie": "Services professionnels et conseil", "sousCategorie": "Conseil en gestion et stratégie d’entreprise" },
        "Fonds National de l'Emploi": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Emploi, insertion professionnelle et placement" },
        "FRANCH SASU": { "categorie": "Médias, culture et communication", "sousCategorie": "Communication digitale, marketing et publicité" },
        "Groupe Fadil": { "categorie": "Services professionnels et conseil", "sousCategorie": "Sociétés holding et groupes diversifiés" },
        "L4G ASSET MANAGEMENT": { "categorie": "Banque, finance et assurance", "sousCategorie": "Gestion d’actifs et conseil en investissement" },
        "Labo d'étude et de contrôle de travaux public": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Études techniques, ingénierie et contrôle des travaux" },
        "LEC": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de fournitures et équipements industriels" },
        "lost & found": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Services aux voyageurs et gestion des objets trouvés" },
        "L² Soluzioni": { "categorie": "Télécommunications et numérique", "sousCategorie": "Services informatiques et solutions numériques" },
        "Maison blanche": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de vêtements et chaussures" },
        "MDC Matelas": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de matelas et articles de literie" },
        "MITCAM S.A": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de véhicules automobiles et pièces détachées" },
        "MTN": { "categorie": "Télécommunications et numérique", "sousCategorie": "Téléphonie mobile et réseaux de télécommunications" },
        "MTN Cameroun": { "categorie": "Télécommunications et numérique", "sousCategorie": "Téléphonie mobile et réseaux de télécommunications" },
        "MyMedia Prime TV": { "categorie": "Médias, culture et communication", "sousCategorie": "Production audiovisuelle et télévision" },
        "Orca": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de meubles, décoration et équipements de la maison" },
        "Ozana Express": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transport express et services de livraison" },
        "Peuple Uni pour la Rénovation Sociale PURS": { "categorie": "Administration, institutions et organismes publics", "sousCategorie": "Partis politiques et organisations civiques" },
        "PLATEAUX JOSS": { "categorie": "Loisirs, sport et espaces verts", "sousCategorie": "Discothèques et établissements de nuit" },
        "QUANTUM A&A SARL": { "categorie": "Services professionnels et conseil", "sousCategorie": "Audit, expertise comptable et conseil fiscal" },
        "Quifeurou": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de matériaux de construction et quincaillerie" },
        "Radio Solution": { "categorie": "Médias, culture et communication", "sousCategorie": "Radio et diffusion audiovisuelle" },
        "SACACAR": { "categorie": "Commerce et distribution", "sousCategorie": "Commerce et distribution de véhicules et équipements automobiles" },
        "Sagemcom": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Fabrication d’équipements électroniques et de télécommunications" },
        "Sano": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Industrie agroalimentaire et fabrication de boissons" },
        "SCDP Cameroon": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Stockage et distribution de produits pétroliers" },
        "SEBC": { "categorie": "Industrie, BTP et artisanat", "sousCategorie": "Exploitation forestière et transformation du bois" },
        "SIMS INTERNATIONAL": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Transit, consignation et services maritimes" },
        "Société Financière Internationale (SFI)": { "categorie": "Banque, finance et assurance", "sousCategorie": "Financement du développement et investissements internationaux" },
        "Societé Quiffeurou ndokoti": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de matériaux de construction et quincaillerie" },
        "SOCINT Sarl": { "categorie": "Commerce et distribution", "sousCategorie": "Commerce général et distribution de marchandises" },
        "Sonam": { "categorie": "Banque, finance et assurance", "sousCategorie": "Assurance et courtage" },
        "STIcomm": { "categorie": "Télécommunications et numérique", "sousCategorie": "Installation et maintenance des réseaux de télécommunications" },
        "Studio photo vidéo": { "categorie": "Médias, culture et communication", "sousCategorie": "Photographie et production audiovisuelle" },
        "TMP": { "categorie": "Commerce et distribution", "sousCategorie": "Vente de fournitures électriques et équipements solaires" },
        "TRADEX S.A.": { "categorie": "Énergie, eau et environnement", "sousCategorie": "Distribution de carburants et produits pétroliers" },
        "Worldwide Express Services": { "categorie": "Transport, voyages et logistique", "sousCategorie": "Messagerie, fret express et livraison" },
        "YOOMEE": { "categorie": "Télécommunications et numérique", "sousCategorie": "Fournisseurs d’accès Internet et services numériques" },
        "1sssz": { "categorie": "Banque, finance et assurance", "sousCategorie": "Services bancaires et financiers de proximité" },
        "ACEP": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "ACEP Cameroun": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "ACEP Cameroun S.A": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Advans Cameroon Akwa": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "AFG Bank (Agence de Yassa)": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "AFG BANK (agence siège)": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Africa Golden Bank": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Afriland First Bank Akwa Millenium": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Afriland First Bank Ndokoti": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Agence Bgfi Logpom": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Assurance building": { "categorie": "Banque, finance et assurance", "sousCategorie": "Assurance et courtage" },
        "Atlantique Epargne": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Banque Atlantique": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Banque Atlantique agence de Bonanjo": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Banque Camerounaise des Petites et Moyennes Entreprises": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BEAC": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banque centrale et politique monétaire" },
        "BGFI": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BGFI BANK": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BGFI Bank Direction Générale": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BGFI Banque": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BICEC Akwa": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BICEC Bali": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BICEC Direction Générale": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "BICEC Ndokoti": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Caisse mobile money": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "CAMEC": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "CCA Babacam": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "CCA BANK BONANJO": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "CCA Direction secteur Littoral": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "CCC Bank": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "CCF": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "CCPC Finance": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "CEC-PROM Dla COOP-CA": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Comeci": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "COMECI Bank": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "COMECI PK 14": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Comeci S.A.": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Community Credit Company": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Crédit Foncier": { "categorie": "Banque, finance et assurance", "sousCategorie": "Crédit immobilier et financement du logement" },
        "Douala Stock Exchange": { "categorie": "Banque, finance et assurance", "sousCategorie": "Marchés financiers et bourse" },
        "Emi Money Nyalla": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "Express Exchange Nyalla": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "Express Exchange PK 14": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "Express Exchange pk10": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "Express Union": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union (village song-makop)": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Finances Bonambappe": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Finances Bonassama": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union la Paix": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Mambanda 1": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Mambanda 2": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Ndogbati": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Ndokoti 2": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Nyalla Pariso": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Omnisport 1": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union Pk10": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union pk12": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union pk8": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Express Union SIC Cacoa": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Financial House S.A.": { "categorie": "Banque, finance et assurance", "sousCategorie": "Services financiers et investissement" },
        "First Trust": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "First Trust Bank Ndokoti": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "General Bank of Cameroon": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "General Bank of Cameroon Akwa": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Immeuble EB-Accion Bank": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "mobile money": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "MTN Mobile Money point": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "MUFFA CAMEROUN": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "NFC Bank": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "NFS": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Ntamccul": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "RECE FINANCES": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "Samaritan Insurance Ndokoti": { "categorie": "Banque, finance et assurance", "sousCategorie": "Assurance et courtage" },
        "Société Générale Denver": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Société Générale du Cameroun": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Standard Chartered": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "UBC Bank": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "Union Bank of Cameroon Plc": { "categorie": "Banque, finance et assurance", "sousCategorie": "Banques commerciales et établissements de crédit" },
        "United crédit": { "categorie": "Banque, finance et assurance", "sousCategorie": "Microfinance et coopératives d’épargne et de crédit" },
        "WAFACASH BONABERI": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "Westem Union Cité Cicam": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "Western Union": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
        "western Union 1": { "categorie": "Banque, finance et assurance", "sousCategorie": "Transfert d’argent et paiement mobile" },
    },
    lieux: {
        // --- COLLÈGES (119 lieux) ---
        "Atlantic Bilingual Collège": { lat: 4.0712718, lon: 9.6505769 }, // OSM way/301575879
        "Colbex College Bilingue de L'exactitude": { lat: 4.1007416, lon: 9.6506526 }, // OSM node/4443408464
        "Collège": { lat: 4.0377725, lon: 9.7229913 }, // OSM node/3074852450
        "Collège Alfred Saker": { lat: 4.0659826, lon: 9.7072788 }, // OSM way/457307814
        "Collége André Malraux": { lat: 4.0525119, lon: 9.7344386 }, // OSM node/3074852451
        "College Bilingue de l'unité": { lat: 4.0849555, lon: 9.6547806 }, // OSM node/4468113301
        "Collège Bilingue du Centre": { lat: 4.0584280, lon: 9.7235888 }, // OSM node/3074851785
        "Collège Bilingue Excellence Tercio": { lat: 4.0198960, lon: 9.7293274 }, // OSM node/3074851780
        "Collège Bilingue FO KAMGA 2": { lat: 4.0586444, lon: 9.7504512 }, // OSM node/3074851782
        "Collège bilingue l'orchidee": { lat: 4.0756014, lon: 9.7466432 }, // OSM node/4382170112
        "Collège Bilingue La Bergère": { lat: 4.0226791, lon: 9.7432091 }, // OSM way/300094752
        "Collège Bilingue la Perfection": { lat: 4.0053485, lon: 9.7642434 }, // OSM way/889376079
        "Collège Bilingue Les Rachetes": { lat: 4.0139826, lon: 9.7634888 }, // OSM node/3074851783
        "Collège Bilingue Mafi Lowa": { lat: 4.0001899, lon: 9.7428616 }, // OSM node/3074851784
        "Collège Bilingue New Look": { lat: 4.0769563, lon: 9.6584661 }, // OSM node/4440834577
        "Collège bilingue petit Rousseau": { lat: 4.0794921, lon: 9.6627195 }, // OSM way/298442515
        "College Bilingue Polyvalent de Yassa": { lat: 4.0032778, lon: 9.8047431 }, // OSM way/450597565
        "College Bilingue Royal-Ndogbong": { lat: 4.0650110, lon: 9.7475398 }, // OSM node/4926194422
        "Collège Catholique Notre Dame": { lat: 4.0429726, lon: 9.6924672 }, // OSM node/3074851790
        "Collège Catholique Saint Charles Boréomée": { lat: 4.0392958, lon: 9.7348892 }, // OSM node/3074851791
        "Collège Charles de Gaulle": { lat: 4.0861084, lon: 9.7625015 }, // OSM way/457411364
        "Collège Chevreul": { lat: 4.0361307, lon: 9.7330484 }, // OSM way/454412802
        "Collège Comeuk": { lat: 3.9812996, lon: 9.7675389 }, // OSM node/3074851794
        "Collège Copseco": { lat: 4.0290160, lon: 9.6996421 }, // OSM node/3074851795
        "Collège CPFO": { lat: 4.0302364, lon: 9.6957283 }, // OSM node/3074851788
        "Collège CPLN": { lat: 4.0219409, lon: 9.7357327 }, // OSM node/3074851789
        "Collège de l'Agape": { lat: 4.0486524, lon: 9.7359106 }, // OSM node/3074973737
        "Collège de la Maternité": { lat: 4.0718945, lon: 9.7327008 }, // OSM node/3074852445
        "Collège de la Responsabilité": { lat: 4.0283374, lon: 9.7869861 }, // OSM node/3074852446
        "Collège de La Salle": { lat: 4.0583382, lon: 9.7033593 }, // OSM node/3074852441
        "Collège de La Vallée": { lat: 3.9939691, lon: 9.7643475 }, // OSM node/3074852442
        "Collège de Ndogmbe": { lat: 4.0384666, lon: 9.7720862 }, // OSM node/3074852443
        "Collège du Levant": { lat: 4.0873774, lon: 9.6724905 }, // OSM way/303080501
        "Collège du Renouveau Centre Social": { lat: 4.0501491, lon: 9.7032592 }, // OSM node/3074852447
        "Collège Esao": { lat: 4.0408288, lon: 9.6934515 }, // OSM node/3074851798
        "Collège et Lycée Dominique Savio": { lat: 4.0338449, lon: 9.6909434 }, // OSM way/457736134
        "Collège Évangélique": { lat: 4.0327108, lon: 9.7165277 }, // OSM node/3074852449
        "Collège EYENGA NKONGO": { lat: 4.0717219, lon: 9.7122621 }, // OSM node/3074851797
        "Collège Fanon et Cesar": { lat: 3.9949610, lon: 9.7706290 }, // OSM node/3074851800
        "College Fosto Daniel d'Oyack": { lat: 4.0220221, lon: 9.7462202 }, // OSM way/753058630
        "Collège Fotso Daniel": { lat: 4.0218462, lon: 9.7459771 }, // OSM node/3074851799
        "Collège Henri Dumont": { lat: 4.0213055, lon: 9.7729761 }, // OSM node/3074851801
        "Collége Herphil": { lat: 4.0058153, lon: 9.7734055 }, // OSM way/889380725
        "Collège Impérial Lozena": { lat: 4.0100041, lon: 9.7597148 }, // OSM node/3074851804
        "Collège INTAC": { lat: 4.0740332, lon: 9.7249314 }, // OSM node/3074851802
        "Collège INTEG": { lat: 4.0469930, lon: 9.7010914 }, // OSM node/3074851803
        "Collège Kamtchoum-Ndami": { lat: 4.0374546, lon: 9.7597340 }, // OSM way/457975134
        "Collège King AKWA": { lat: 4.0482006, lon: 9.6991971 }, // OSM node/3074851805
        "Collège L'Educateur": { lat: 3.9900085, lon: 9.7729924 }, // OSM node/3074968599
        "Collège La Conquette": { lat: 4.0678880, lon: 9.7557972 }, // OSM node/3074851808
        "Collège La Roche": { lat: 4.0435314, lon: 9.7508650 }, // OSM node/3074851809
        "Collège Lamartine Cefop": { lat: 4.0902874, lon: 9.6585459 }, // OSM way/303078558
        "Collège Le Nil": { lat: 4.0826304, lon: 9.7737932 }, // OSM node/3074851810
        "Collège Les Conquerants COL-CO": { lat: 4.0219743, lon: 9.7455262 }, // OSM node/3074851811
        "Collège Libermann": { lat: 4.0457521, lon: 9.6927961 }, // OSM way/299547386
        "Collège Mahoua Tachomkam": { lat: 4.0004167, lon: 9.7608201 }, // OSM node/3074851814
        "Collège Maître Fotso": { lat: 4.0137358, lon: 9.7701347 }, // OSM node/3074851815
        "Collège MALANGUÉ": { lat: 4.0681493, lon: 9.7596741 }, // OSM node/3074851813
        "Collège Manga et Sarah": { lat: 4.0166351, lon: 9.7978195 }, // OSM node/4447581350
        "Collège Moderne Bilingue l'Étoile": { lat: 4.0862045, lon: 9.7631220 }, // OSM way/457411363
        "Collège Pascal Tohoua KAMGA": { lat: 4.0582867, lon: 9.7529305 }, // OSM node/3074851817
        "Collège Pilote Bilingue de KOTTO": { lat: 4.0893955, lon: 9.7547629 }, // OSM node/3074851818
        "Collège Polyvalent BÉPANDA": { lat: 4.0743435, lon: 9.7229556 }, // OSM node/3074851820
        "Collège Polyvalent Bilingue Baho": { lat: 4.0824643, lon: 9.7343597 }, // OSM way/480005581
        "Collège Polyvalent de DOUALA": { lat: 4.0398707, lon: 9.6976149 }, // OSM node/3074851824
        "Collège Polyvalent Deogratias": { lat: 4.0353621, lon: 9.7803431 }, // OSM node/3074851821
        "Collège Polyvalent Maria Goretti": { lat: 4.0301985, lon: 9.7068213 }, // OSM node/3074851822
        "Collège Polyvalent Sainte Louise": { lat: 3.9879047, lon: 9.7649020 }, // OSM node/3074851823
        "Collège Pozam": { lat: 4.0148180, lon: 9.7273585 }, // OSM way/449567803
        "Collège Prime Agnesseau": { lat: 4.0288078, lon: 9.7602728 }, // OSM node/3074851826
        "Collège Privé La Manne": { lat: 3.9896201, lon: 9.7648778 }, // OSM node/3074851827
        "Collège Privé Laïc André Nguebong": { lat: 4.0193371, lon: 9.7689493 }, // OSM node/3074851771
        "Collège Privé Laïc Bilingue Saint-Benoît": { lat: 4.0937927, lon: 9.6211233 }, // OSM way/448335124
        "Collège privé laic saint emile": { lat: 4.0617251, lon: 9.6550347 }, // OSM node/4468111259
        "Collège Privé Moungang": { lat: 4.0188289, lon: 9.7551139 }, // OSM node/3074851828
        "Collège Privé NKOUALONG": { lat: 4.0763841, lon: 9.8035965 }, // OSM node/3074851829
        "College prive Sainte Marthe": { lat: 4.0269891, lon: 9.7285818 }, // OSM way/299831363
        "Collège Privée la Cadenelle": { lat: 4.0527198, lon: 9.7713990 }, // OSM node/3074851830
        "Collège Protestant Emilie Saker": { lat: 4.0543786, lon: 9.7022789 }, // OSM way/458336331
        "College Saint Esprit": { lat: 4.0429806, lon: 9.6925119 }, // OSM way/299550573
        "Collège Saint Joseph Bassa": { lat: 4.0510162, lon: 9.7744286 }, // OSM node/3074851832
        "Collège Saint Michel": { lat: 4.0383093, lon: 9.7266516 }, // OSM way/301197653
        "Collège St. Laurent Ndogpassi III": { lat: 4.0126289, lon: 9.7545468 }, // OSM node/3074852433
        "Collège Ste. Marthe": { lat: 4.0269864, lon: 9.7289870 }, // OSM node/3074852435
        "Collège Tcheuffa Fils": { lat: 4.0888324, lon: 9.6560634 }, // OSM way/303079503
        "Copkoto Collège": { lat: 4.0029500, lon: 9.7431258 }, // OSM node/3074851770
        "Divine International College of Wisdom": { lat: 4.0608107, lon: 9.7227816 }, // OSM way/299769315
        "ENTREE COLLEGE CHRISTINA": { lat: 4.0814437, lon: 9.7862078 }, // OSM node/4394185960
        "ETI Collège Annalité": { lat: 4.0251334, lon: 9.7415723 }, // OSM node/3074852494
        "ITBA Collège": { lat: 4.0099761, lon: 9.7356878 }, // OSM node/3074852654
        "Lauréats Modern Bilingual Secondary School": { lat: 4.0920669, lon: 9.7363893 }, // OSM way/900485475
        "Les Canaris Collège Moderne Bilingue": { lat: 4.0983261, lon: 9.7469665 }, // OSM node/3074852687
        "Lycee Bilingue de Bekoko": { lat: 4.1154392, lon: 9.5809017 }, // OSM way/368957310
        "Lyceé Bilingue de Bojongo": { lat: 4.0958439, lon: 9.6248278 }, // OSM way/301575546
        "Lycée Bilingue de Deido": { lat: 4.0651442, lon: 9.7153335 }, // OSM way/457407033
        "Lycée Bilingue de NIALA": { lat: 4.0310669, lon: 9.7697680 }, // OSM node/3074852690
        "Lycée bilingue de sodiko": { lat: 4.1158817, lon: 9.6687932 }, // OSM way/301581202
        "Lycée Bilingue du Génie Militaire": { lat: 4.0448289, lon: 9.7799092 }, // OSM way/449411165
        "Lycée Cité des Palmiers": { lat: 4.0521881, lon: 9.7657669 }, // OSM way/459422588
        "Lycée d'Akwa": { lat: 4.0516683, lon: 9.7041485 }, // OSM way/457394820
        "Lycée d'OYAK": { lat: 4.0273010, lon: 9.7414236 }, // OSM node/3074974187
        "Lycée de Bonamoussadi": { lat: 4.0950734, lon: 9.7378899 }, // OSM way/457415574
        "Lycée de Japoma": { lat: 4.0307607, lon: 9.7997195 }, // OSM way/454357963
        "Lycée de MAKÉPÉ": { lat: 4.0824396, lon: 9.7578619 }, // OSM node/3074852707
        "Lycée de NDOGHEM": { lat: 4.0622720, lon: 9.7915920 }, // OSM node/3074852708
        "Lycée de New Bell": { lat: 4.0378421, lon: 9.7072257 }, // OSM way/230105343
        "Lycée de Nylon Brazzaville": { lat: 4.0260759, lon: 9.7273492 }, // OSM node/3074852710
        "Lycée de Nylon Ndogpassi": { lat: 4.0084861, lon: 9.7659855 }, // OSM way/889271790
        "Lycée Joss": { lat: 4.0340007, lon: 9.6863822 }, // OSM way/450654611
        "Lycée Polyvalent de Bonaberi": { lat: 4.0838697, lon: 9.6693693 }, // OSM way/303221785
        "Lycée Technique de Bonadoumbe": { lat: 4.0251537, lon: 9.6989396 }, // OSM node/3074852698
        "Lycée Technique de Nylon Ndogpassi": { lat: 4.0074988, lon: 9.7634735 }, // OSM way/889376078
        "Lycée Technique Douala Koumassi": { lat: 4.0350163, lon: 9.6923364 }, // OSM way/457960348
        "Lycée TSF Mongo Joseph": { lat: 4.0308894, lon: 9.7018485 }, // OSM way/402895399
        "Menemo Bilingual Collège": { lat: 3.9939832, lon: 9.7712233 }, // OSM node/3074852714
        "Presbyterian Secondary School of Douala": { lat: 4.0720887, lon: 9.6687386 }, // OSM way/303169449
        "Sacred Heart College of Douala": { lat: 4.0311158, lon: 9.7069153 }, // OSM node/3074852730
        "STAF Collège": { lat: 4.0090116, lon: 9.7391341 }, // OSM node/3074852728
        "Street into Wisdom bilingual College": { lat: 4.0089620, lon: 9.7450174 }, // OSM node/4413468057
// --- FORMATION PROFESSIONNELLE (40 lieux) ---
        "African Institute of Mines": { lat: 4.0726384, lon: 9.7932629 }, // OSM way/300469436
        "Akala Institute": { lat: 4.0873326, lon: 9.6640676 }, // OSM way/298436037
        "Auto école Européene": { lat: 4.0362835, lon: 9.7512579 },
        "Auto école Moro": { lat: 4.0930537, lon: 9.6487136 }, // OSM way/298368450
        "auto école planète pk10": { lat: 4.0498135, lon: 9.7745587 }, // OSM way/300428309
        "Auto école Saint-Cyr": { lat: 4.0480777, lon: 9.7705941 },
        "Centre de Formation Professionelle et Universitaire": { lat: 4.0295953, lon: 9.6961880 }, // OSM node/3074851775
        "Centre de Formation Professionnelle d'Excellence": { lat: 4.0457504, lon: 9.7312921 }, // OSM way/887285096
        "Centre de Formation Professionnelle d'excellence de Douala": { lat: 4.0463917, lon: 9.7316062 }, // OSM way/299881636
        "Elohim Bilingual Institute": { lat: 3.9981954, lon: 9.7654075 }, // OSM way/300397422
        "IAES Institut African des Enseignement Secondaire": { lat: 4.0279211, lon: 9.7905992 }, // OSM node/3074852641
        "Institut Bilingue de l'Excellence": { lat: 4.0198158, lon: 9.7250256 }, // OSM node/3074852659
        "Institut Bilingue Nzihi": { lat: 4.0071773, lon: 9.7649005 }, // OSM node/3074852657
        "Institut Bilingue Tonji": { lat: 4.0690249, lon: 9.6607022 }, // OSM way/298446952
        "Institut d'Études Techniques": { lat: 4.0891542, lon: 9.6619211 }, // OSM way/303164451
        "Institut de Technologie et de Gestion": { lat: 4.0247352, lon: 9.7819415 }, // OSM node/3074852680
        "Institut des Sciences Economiques et Sociales": { lat: 4.0627462, lon: 9.7145560 }, // OSM node/3074852681
        "Institut Moderne Polyvalent": { lat: 4.0873892, lon: 9.6699654 }, // OSM way/303161508
        "Institut National de Statistique": { lat: 4.0394822, lon: 9.6838816 }, // OSM way/299539189
        "Institut NCEASSI": { lat: 4.0307710, lon: 9.7673134 }, // OSM node/3074852660
        "Institut NKEUNE Polyvalent Bilingue de MAKÉPÉ": { lat: 4.0772914, lon: 9.7464618 }, // OSM node/3074852661
        "Institut Panafricain pour le Développement": { lat: 4.0418972, lon: 9.7322845 },
        "Institut Polyvalent de Bomono-ba-Mbengue": { lat: 4.1380525, lon: 9.5957296 }, // OSM way/368957636
        "Institut Polyvalent de BONAMOUSSADI": { lat: 4.0933129, lon: 9.7440530 }, // OSM node/3074852668
        "Institut Polyvalent La Sorbone Fondation EPABO": { lat: 4.0662719, lon: 9.7267345 }, // OSM node/3074852662
        "Institut Polyvalent Martin Luther King": { lat: 4.0769368, lon: 9.6664918 }, // OSM way/303218130
        "Institut Polyvalent Minfana": { lat: 4.0818337, lon: 9.7947999 }, // OSM way/719668484
        "Institut Polyvalent MITANYOU": { lat: 4.0469276, lon: 9.7349564 }, // OSM node/3074852664
        "Institut Polyvalent Njo Njo": { lat: 4.0243347, lon: 9.6983067 }, // OSM node/4347022089
        "Institut Polyvalent Ouakam Ndogpassi II": { lat: 4.0234504, lon: 9.7766879 }, // OSM node/3074852667
        "Institut Privé Polyvalent FOSSO IPPF": { lat: 4.0774271, lon: 9.7317085 }, // OSM node/3074852669
        "Institut Professionnel des Technologie Industriel": { lat: 4.0213665, lon: 9.7288675 }, // OSM node/3074852670
        "Institut Saint Louis": { lat: 4.0561503, lon: 9.7835604 }, // OSM node/3074852671
        "Institut Secondaire de Technologie": { lat: 4.0434568, lon: 9.7266710 }, // OSM way/449381557
        "Institut tech et prof": { lat: 4.0862380, lon: 9.6652075 }, // OSM way/298436007
        "Institut Technique Industriel et Commercial": { lat: 4.0381627, lon: 9.7657453 }, // OSM node/3074852677
        "Institut Universitaire de la Côte": { lat: 4.0591797, lon: 9.7026759 }, // OSM way/456015283
        "Institut Universitaire Maaron": { lat: 4.0656266, lon: 9.7080100 }, // OSM node/4534752178
        "Institute Universitaire et Strategique de L'estuaire": { lat: 4.0454341, lon: 9.7350172 }, // OSM way/457491873
        "IPBP Institut Polyvalent Bilingue Piedjou": { lat: 3.9955966, lon: 9.7845769 }, // OSM node/3074852645
// --- UNIVERSITÉS ET GRANDES ÉCOLES (18 lieux) ---
        "Clinique de l'Université": { lat: 4.0548642, lon: 9.7330070 }, // OSM node/4418786090
        "Faculté de Génie Industriel": { lat: 4.0907298, lon: 9.8040057 }, // OSM node/4516055381
        "Faculté de Médecine et des Sciences Pharmaceutiques": { lat: 4.0902857, lon: 9.8019431 }, // OSM node/4516055380
        "Faculté des Sciences": { lat: 4.0580314, lon: 9.7406129 }, // OSM node/3074852499
        "Hipe University Institute": { lat: 4.0740677, lon: 9.6758084 }, // OSM node/7713402286
        "Institut Superieur": { lat: 4.0609382, lon: 9.7136276 }, // OSM node/3074852676
        "Institut Superieur de Management": { lat: 4.0459193, lon: 9.6922724 }, // OSM node/3074852675
        "Institut Supérieur de Technologie et de Management": { lat: 4.0874312, lon: 9.6734389 }, // OSM way/303080395
        "Institut Supérieur des Technologies et du Design Industriel": { lat: 4.0834652, lon: 9.7805939 }, // OSM way/454357954
        "Institut Supérieur Evangélique des Technologies Appliquées et de Gestion": { lat: 3.9980584, lon: 9.8004786 }, // OSM way/606742367
        "ISTM Institut Supérieur de Technologie et de Management": { lat: 4.0878351, lon: 9.6733593 }, // OSM node/3073807353
        "JFN Hightech University Institute": { lat: 4.0751300, lon: 9.7359695 }, // OSM node/12742097793
        "Saint Louis University Institute": { lat: 4.0094547, lon: 9.7420817 }, // OSM node/13256662445
        "Université Catholique Saint Jérome": { lat: 4.0421838, lon: 9.6918240 }, // OSM way/299545472
        "Université de Douala Campus de Logbesou": { lat: 4.0918963, lon: 9.8034712 }, // OSM way/772269579
        "Université de Douala campus Ndog-Bong": { lat: 4.0563575, lon: 9.7435512 }, // OSM way/349873426
        "Université de Douala campus principal": { lat: 4.0557375, lon: 9.7344224 }, // OSM way/349869565
        "Université de DOUALA Écoles Doctorales": { lat: 4.0585681, lon: 9.7016532 }, // OSM node/3074852834
// --- ÉCOLES PRIMAIRES ET SECONDAIRES (332 lieux) ---
        "African Bilingual School": { lat: 4.1172256, lon: 9.5776128 }, // OSM way/368957127
        "asassa": { lat: 3.9903299, lon: 9.8047441 }, // OSM node/9967147618
        "Auto eécole Flaubert Legrand Ndokoti": { lat: 4.0457459, lon: 9.734457 },
        "Auto-Ecole Pilote": { lat: 3.9997605, lon: 9.8030899 },
        "Auto-école Planète": { lat: 4.0733566, lon: 9.6777321 },
        "Bakoko Congregation and school": { lat: 4.1295275, lon: 9.5803948 }, // OSM way/368957382
        "Bandom Michel Bilingue": { lat: 4.0489973, lon: 9.7354463 }, // OSM node/3074851760
        "Bilingual Foundation School Mother Berenice": { lat: 3.9950704, lon: 9.7580071 }, // OSM node/4446073935
        "Bilingual Kindergarden and Primary School Bonaberi": { lat: 4.0720652, lon: 9.6667543 }, // OSM way/299463745
        "Bilingual Nursery and Primary School": { lat: 4.0848410, lon: 9.6712608 }, // OSM way/303223910
        "Bright School": { lat: 4.1280063, lon: 9.5849816 }, // OSM way/363186768
        "CAFRAD": { lat: 4.0808737, lon: 9.6734190 }, // OSM node/4547849770
        "Camara Laye Groupe Scolaire Bilingue": { lat: 4.0766208, lon: 9.7688651 }, // OSM way/856735904
        "CBC École de Babylone": { lat: 4.0244349, lon: 9.7089492 }, // OSM node/3074851763
        "CEBAD": { lat: 4.0695396, lon: 9.7225432 }, // OSM node/3074851764
        "Centre de Rééducation des Enfants Sourds-CRES": { lat: 4.0322967, lon: 9.7120500 }, // OSM node/4741294322
        "Centre Linguistique": { lat: 4.0304556, lon: 9.6881270 }, // OSM node/3074851773
        "Centre Linguistique Islamique du Cameroun": { lat: 4.0289696, lon: 9.6983542 }, // OSM node/3074851772
        "Centre Romulus et Remus": { lat: 4.0895936, lon: 9.7392765 }, // OSM node/3074851774
        "Centre social prive HUP-JEFI": { lat: 4.1399797, lon: 9.5927749 }, // OSM way/368957738
        "CES de Bomono-Bomono": { lat: 4.1551773, lon: 9.6152110 }, // OSM way/368958036
        "CES de Mambanda": { lat: 4.0611874, lon: 9.6649908 }, // OSM way/303165417
        "CFPD": { lat: 4.0770699, lon: 9.7533302 }, // OSM node/3074851769
        "Charité": { lat: 4.0534069, lon: 9.7209836 }, // OSM node/3074851778
        "Christ the king Bilingual school": { lat: 4.0640312, lon: 9.6546922 }, // OSM node/4468111253
        "Christina Bilingual Primary school": { lat: 4.0903048, lon: 9.6535026 }, // OSM node/4706138390
        "Complex bilingue": { lat: 4.0836765, lon: 9.6531916 }, // OSM node/4444144974
        "complexe de coeur": { lat: 4.0863428, lon: 9.7521378 }, // OSM way/300246918
        "Complexe Scolaire Bilingue l'ébène de Yassa": { lat: 3.9907844, lon: 9.8152393 }, // OSM way/966733025
        "Complexe Scolaire de la Liberté": { lat: 4.0338203, lon: 9.7459033 }, // OSM node/3074852455
        "Complexe Scolaire INFA": { lat: 4.0381176, lon: 9.7569462 }, // OSM way/457975139
        "Complexe Scolaire les Bassons": { lat: 4.0769491, lon: 9.7739472 }, // OSM node/3074852456
        "crêche": { lat: 4.0867841, lon: 9.7512411 }, // OSM node/4382170124
        "Crêche Cocotchou": { lat: 4.0881205, lon: 9.7679968 }, // OSM way/300385825
        "Crèche et Maternelle": { lat: 4.0299977, lon: 9.6961841 }, // OSM node/3074852459
        "Crêche Gifted Kids": { lat: 4.0861732, lon: 9.7506631 }, // OSM way/300193649
        "Crèche Le Mérite": { lat: 3.9964354, lon: 9.7721249 }, // OSM node/3074852457
        "Crèche Maternelle Primaire": { lat: 4.0220580, lon: 9.6973531 }, // OSM node/3074852458
        "Divine Vision English Nursarry and Primary School": { lat: 4.0742883, lon: 9.6657524 }, // OSM way/298442669
        "Down Nursery School": { lat: 4.0809640, lon: 9.7721384 }, // OSM node/3074852461
        "EACH": { lat: 4.0387476, lon: 9.7117209 }, // OSM node/3074852462
        "Écoele princess": { lat: 4.0737569, lon: 9.6566025 }, // OSM node/4441800676
        "Ecole Adventiste": { lat: 4.0377406, lon: 9.6935052 }, // OSM node/967892146
        "École Américaine": { lat: 4.0231522, lon: 9.7034611 }, // OSM node/3074852835
        "École Bilingue Américaine": { lat: 4.0922644, lon: 9.8010650 }, // OSM node/3074852836
        "Ecole Bilingue Arc-en-ciel": { lat: 4.0979867, lon: 9.5772113 }, // OSM way/368956747
        "École bilingue de l'estuaire": { lat: 4.0805517, lon: 9.6501243 }, // OSM node/4468113305
        "ECOLE BILINGUE DU SOLEIL": { lat: 4.0792501, lon: 9.7896737 }, // OSM way/300470178
        "Ecole bilingue la Persévérance Plus": { lat: 4.0140906, lon: 9.7479578 }, // OSM node/3424944544
        "École Bilingue la Pouponnière d&apos;AKWA": { lat: 4.0435656, lon: 9.7123391 }, // OSM node/3074852840
        "École Bilingue la Pouponnière d'AKWA": { lat: 4.0435656, lon: 9.7123391 }, // OSM node/3074974224
        "École bilingue la sagesse": { lat: 4.1020698, lon: 9.6461286 }, // OSM node/4472439395
        "École Bilingue Le Grand Monde": { lat: 4.0668768, lon: 9.7608266 }, // OSM node/3074852837
        "École bilingue martin luther king": { lat: 4.0754308, lon: 9.7281250 }, // OSM node/4397257005
        "École Bilingue Nouvel Espoir": { lat: 4.0519879, lon: 9.7393010 }, // OSM node/7075544885
        "École Bilingue Primaire Maternelle": { lat: 4.0531704, lon: 9.6938117 }, // OSM node/3074852838
        "École Bilingue St Vladimir": { lat: 4.0619007, lon: 9.7663386 }, // OSM node/3074852839
        "École Catholique Bilingue Notre Dame": { lat: 4.0429653, lon: 9.6920386 }, // OSM node/3074852845
        "École Catholique de Ndogbong": { lat: 4.0591552, lon: 9.7465220 }, // OSM node/3074852849
        "École Catholique de Newtown Aéroport": { lat: 4.0132512, lon: 9.7273876 }, // OSM node/3074852850
        "École Catholique Notre Dame de Lourdes de Japoma": { lat: 4.0317028, lon: 9.7952057 }, // OSM node/3074852846
        "École Catholique St. Kisito de Bépanda": { lat: 4.0522297, lon: 9.7224784 }, // OSM node/3074852848
        "École CEBEC": { lat: 4.0209851, lon: 9.7336781 }, // OSM node/3074852844
        "École CEBEC Bépanda": { lat: 4.0546521, lon: 9.7247189 }, // OSM node/3074852843
        "Ecole D'excellence Primaire": { lat: 3.9963711, lon: 9.7647781 }, // OSM node/4446073910
        "École de Football des Brasseries du Cameroun": { lat: 4.0434086, lon: 9.7442341 }, // OSM node/3074852952
        "École de la Paix de Dieu": { lat: 4.0618560, lon: 9.7890581 }, // OSM node/3074852953
        "École du pneu": { lat: 4.0861505, lon: 9.6601887 }, // OSM way/298444445
        "École emiraie": { lat: 4.0104666, lon: 9.7992497 }, // OSM way/447686502
        "Ecole Genie Civile": { lat: 4.0343013, lon: 9.7853605 }, // OSM node/3074852495
        "École Henri Dumont": { lat: 4.0254917, lon: 9.7731078 }, // OSM node/3074852852
        "École La Colombe de BOKO": { lat: 3.9895424, lon: 9.7583964 }, // OSM node/3074852853
        "École La Conscience de BOKO": { lat: 3.9937347, lon: 9.7639131 }, // OSM node/3074852854
        "École La Prévoyance de MAKÉPÉ": { lat: 4.0701158, lon: 9.7370502 }, // OSM node/3074852857
        "École la trinité": { lat: 4.0266347, lon: 9.7926385 }, // OSM node/4447581357
        "École Les Amis de Jesus": { lat: 4.0917842, lon: 9.7392626 }, // OSM node/3074852858
        "Ecole maternelle Bonamoussadi": { lat: 4.0964495, lon: 9.7393095 }, // OSM way/900485481
        "École Maternelle Cité des Palmiers": { lat: 4.0566469, lon: 9.7615162 }, // OSM node/3074852865
        "École maternelle de Bonendale": { lat: 4.1153286, lon: 9.6523020 }, // OSM way/301577577
        "École Maternelle Dominique Savio": { lat: 4.0369770, lon: 9.6833350 }, // OSM way/457736128
        "École Maternelle et Primaire Bilingue St. Augustin": { lat: 4.0838626, lon: 9.7647372 }, // OSM node/3074852870
        "École Maternelle et Primaire Les Vainqueurs": { lat: 3.9938126, lon: 9.7628145 }, // OSM node/3074852871
        "École Maternelle La Gloire": { lat: 3.9998823, lon: 9.7518837 }, // OSM node/3074852866
        "école maternelle lili": { lat: 4.0968402, lon: 9.7389807 }, // OSM node/5843031285
        "École maternelle monelle": { lat: 4.1015079, lon: 9.6451067 }, // OSM node/4472439396
        "École maternelle petir rousseau": { lat: 4.0796864, lon: 9.6633422 }, // OSM way/298442486
        "Ecole Maternelle Publique Bojongo": { lat: 4.0868237, lon: 9.6204435 }, // OSM way/364139592
        "Ecole Maternelle Publique de Bekoko": { lat: 4.1147392, lon: 9.5767866 }, // OSM way/368957056
        "École Maternelle Publique de Bilongue": { lat: 4.0150230, lon: 9.7394305 }, // OSM node/3074852868
        "École Maternelle Saint Raymond": { lat: 4.0315746, lon: 9.7174338 }, // OSM node/3074852876
        "École MINSKEDDIES": { lat: 4.0704324, lon: 9.7144186 }, // OSM node/4393873415
        "École Moderne Emili-Fran": { lat: 4.0276239, lon: 9.7881195 }, // OSM node/3074852879
        "Ecole Motue Philomene": { lat: 4.0223482, lon: 9.7469466 }, // OSM way/753058633
        "École Normale d'Instituteur de l'Enseignemunt General": { lat: 4.0909253, lon: 9.7322491 }, // OSM node/3075597111
        "École Normale d'Instituteurs de l'Enseignement Technique de Douala": { lat: 3.9835659, lon: 9.7806886 }, // OSM way/855780552
        "École Petit Joss": { lat: 4.0360730, lon: 9.6837723 }, // OSM node/3074852881
        "École Populaire Bilingue YOYONG": { lat: 4.0662530, lon: 9.7297932 }, // OSM node/3074852882
        "École primaire bilingue": { lat: 4.0723942, lon: 9.6626277 }, // OSM node/4444144988
        "École Primaire Bilingue La Gloire": { lat: 4.0002630, lon: 9.7523030 }, // OSM node/3074852883
        "École primaire bilingue petit Rousseau": { lat: 4.0793116, lon: 9.6630512 }, // OSM way/298436008
        "École Primaire Catholique": { lat: 4.0746631, lon: 9.6735476 }, // OSM way/303175537
        "École Primaire Dominique Savio": { lat: 4.0260830, lon: 9.6953253 }, // OSM way/457736130
        "École Primaire et Maternelle Bilingue Combi 747": { lat: 3.9962276, lon: 9.7686617 }, // OSM node/3074852889
        "École Primaire et Maternelle Bilingue de La Régénération": { lat: 3.9953863, lon: 9.7725021 }, // OSM node/3074852891
        "École Primaire et Maternelle Bilingue La Jeunesse": { lat: 4.0038638, lon: 9.7442080 }, // OSM node/3074852890
        "Ecole Primaire et Maternelle de Bomono-ba-Jedou": { lat: 4.1565410, lon: 9.6093399 }, // OSM way/368957902
        "Ecole primaire et maternelle de Bonewonda Akwa Nord": { lat: 4.0749223, lon: 9.7173705 }, // OSM way/456090654
        "École Primaire et Maternelle du Camp Bertaut": { lat: 4.0407483, lon: 9.7070547 }, // OSM node/3074852893
        "École primaire et maternelle leader": { lat: 4.0983299, lon: 9.6447241 }, // OSM node/4472439394
        "École primaire et maternelle ndobo": { lat: 4.1074631, lon: 9.6324166 }, // OSM node/4472440864
        "École Primaire et Maternelle Saint Raymond": { lat: 4.0323443, lon: 9.7184888 }, // OSM node/3074852892
        "École Primaire Laïque Bilingüe des Nations": { lat: 4.0121266, lon: 9.7233664 }, // OSM node/3074852885
        "École primaire mabanda": { lat: 4.0716694, lon: 9.6634072 }, // OSM node/4444144984
        "Ecole primaire marternel la grâce": { lat: 4.0931658, lon: 9.7408687 }, // OSM node/4332529898
        "École Primaire Maternelle": { lat: 4.0328067, lon: 9.7157303 }, // OSM node/3074852886
        "École primaire maternelle de Nyalla": { lat: 4.0493203, lon: 9.7731956 }, // OSM way/300447202
        "Ecole Primaire Maternelle Mixte la Paix de Nyalla": { lat: 4.0335703, lon: 9.7840687 }, // OSM node/3074852490
        "Ecole primaire Mission catholique": { lat: 4.1431168, lon: 9.5913838 }, // OSM way/368957769
        "École Primaire St. Gerard": { lat: 4.0665003, lon: 9.7136572 }, // OSM node/3074852887
        "École Primaire Ste. Anne": { lat: 4.0296047, lon: 9.7097799 }, // OSM node/3074852888
        "École Prime Laïc de NDOGSEMBI": { lat: 4.0429450, lon: 9.7388636 }, // OSM node/3074852899
        "École Privé Bilingue les Oisillons": { lat: 4.0887089, lon: 9.7809941 }, // OSM node/3074974681
        "École Privé La Dauphine": { lat: 4.0559161, lon: 9.7499579 }, // OSM node/3074852901
        "École Privé Laïc Bonamoussongo": { lat: 4.0729999, lon: 9.7257753 }, // OSM node/3074852902
        "École Privé Laïque Ouambo Abraham": { lat: 4.0232161, lon: 9.7313036 }, // OSM node/3074852903
        "École Privée Alliance": { lat: 3.9955045, lon: 9.7796981 }, // OSM node/3074852904
        "École Privée La Fontaine II Bobongo": { lat: 4.0047625, lon: 9.7490453 }, // OSM node/3074852905
        "École Privée Laïque Bilingue Le Futur Monde": { lat: 4.0657814, lon: 9.6665918 }, // OSM way/303167263
        "École Privée Laïque La Capacité": { lat: 3.9922265, lon: 9.7477077 }, // OSM node/3074852907
        "École privée laïque Le Bobongo": { lat: 4.0066028, lon: 9.7473139 }, // OSM node/3255758495
        "École Privée Laïque Primaire et Maternelle": { lat: 4.0615342, lon: 9.7197082 }, // OSM node/3074852908
        "Ecole Privee les Conquerants": { lat: 4.0217196, lon: 9.7463910 }, // OSM way/753058632
        "Ecole privee Petit Monde": { lat: 4.0616888, lon: 9.7197904 }, // OSM node/6990209328
        "École Public De Yatchika": { lat: 3.9815504, lon: 9.8038626 }, // OSM node/3074852910
        "Ecole public du C.A.O Bepanda Omnisport": { lat: 4.0585698, lon: 9.7229354 }, // OSM node/4419001717
        "École Publique Bépanda-Bonewanda": { lat: 4.0718238, lon: 9.7235633 }, // OSM way/479999472
        "École Publique Bilingue de Bonaberi": { lat: 4.0976531, lon: 9.6566291 }, // OSM way/301583793
        "École Publique Bilingue Nkonjibe": { lat: 4.0802410, lon: 9.6608231 }, // OSM way/303174644
        "École Publique Bonadiwoto": { lat: 4.0153272, lon: 9.7284460 }, // OSM node/3074852912
        "École Publique Cité des Palmiers": { lat: 4.0567078, lon: 9.7607924 }, // OSM node/3074852914
        "École Publique d'Akwa": { lat: 4.0510448, lon: 9.7036699 }, // OSM way/457394819
        "École Publique d'OYAK": { lat: 4.0271617, lon: 9.7416750 }, // OSM node/3074974699
        "École Publique de BALI": { lat: 4.0373875, lon: 9.6975654 }, // OSM node/3074852920
        "École publique de Bépanda": { lat: 4.0567829, lon: 9.7209262 }, // OSM way/457402252
        "Ecole Publique de Bomono-ba-Mbengue": { lat: 4.1333402, lon: 9.5898911 }, // OSM way/368957432
        "École Publique de Bonaberi": { lat: 4.0765091, lon: 9.6708688 }, // OSM way/303174786
        "École Publique de Bonadoumbe": { lat: 4.0258296, lon: 9.6994321 }, // OSM node/3074852924
        "École Publique de Bonamatoumbe": { lat: 4.0943233, lon: 9.6699712 }, // OSM way/303079505
        "École Publique de Bonamikano": { lat: 4.0810881, lon: 9.6771451 }, // OSM way/303224565
        "École Publique de Bonamouang": { lat: 4.0832775, lon: 9.7202138 }, // OSM way/457299350
        "École publique de Bonendale": { lat: 4.1159350, lon: 9.6519593 }, // OSM way/301577581
        "Ecole Publique de Deido": { lat: 4.0651973, lon: 9.7160709 }, // OSM way/457407034
        "École Publique de Diboum II": { lat: 4.0115463, lon: 9.7484487 }, // OSM way/335380665
        "École Publique de Dubamba-Bonaloko": { lat: 4.0255717, lon: 9.7250869 }, // OSM node/3074852933
        "École Publique de JAPOMA": { lat: 4.0316609, lon: 9.7991759 }, // OSM node/3074852934
        "École Publique de la Cité SIC": { lat: 4.0509772, lon: 9.7301566 }, // OSM node/3074852945
        "École Publique de Logbessou": { lat: 4.0820269, lon: 9.7824054 }, // OSM way/301380525
        "École Publique de Ndogbong": { lat: 4.0515466, lon: 9.7477415 }, // OSM node/3074852967
        "École Publique de Ndogmbe": { lat: 4.0372195, lon: 9.7617743 }, // OSM way/457975140
        "École Publique de Ndogpassi III": { lat: 4.0019693, lon: 9.7565534 }, // OSM way/449434195
        "École Publique de Ndogpassi IIIB": { lat: 4.0041234, lon: 9.7463490 }, // OSM node/3074852937
        "École Publique de NEW BELL": { lat: 4.0330442, lon: 9.7067091 }, // OSM node/3074852940
        "École Publique de New Bell Bassa": { lat: 4.0297400, lon: 9.7042995 }, // OSM way/743151326
        "École Publique de New Deido": { lat: 4.0612751, lon: 9.7167142 }, // OSM way/301197945
        "École Publique de Newtown Aéroport": { lat: 4.0170565, lon: 9.7245544 }, // OSM node/3074852942
        "École Publique de Nkongmondo": { lat: 4.0350630, lon: 9.6996677 }, // OSM node/3074852943
        "École Publique de Nylon": { lat: 4.0296535, lon: 9.7274219 }, // OSM node/3074852944
        "Ecole publique de Yassa": { lat: 3.9816456, lon: 9.8038694 },
        "École Publique Mixte de New Bell Aviation": { lat: 4.0243594, lon: 9.7111677 }, // OSM node/3074852915
        "École Publique Newtown Aéroport Bloc 4": { lat: 4.0102315, lon: 9.7259007 }, // OSM node/3074852916
        "École Publique Primaire et Maternelle GR.I et II Cité Berge": { lat: 4.0009616, lon: 9.7458686 }, // OSM node/3074852917
        "École Régionale de Sécurité Incendie": { lat: 4.0278768, lon: 9.7231761 }, // OSM node/13406406947
        "École Saint André": { lat: 4.0538771, lon: 9.7778505 }, // OSM node/3074852948
        "École Saint Bruno": { lat: 4.0287548, lon: 9.7246179 }, // OSM node/3074852949
        "École Saint Louis": { lat: 4.0879591, lon: 9.6468093 }, // OSM way/298326120
        "École St. Jean Bosco": { lat: 4.0448618, lon: 9.6928182 }, // OSM way/299538962
        "École St. Nicolas Ndogpassi II": { lat: 4.0192137, lon: 9.7599154 }, // OSM node/3074852950
        "École Ste. Anne": { lat: 4.0377131, lon: 9.7091149 }, // OSM node/3074852951
        "École sup de formation professionalle": { lat: 4.0723592, lon: 9.7178473 }, // OSM node/4397257010
        "École Supérieure d’Ingenieur d’Afrique Centrale": { lat: 4.0375411, lon: 9.7658629 }, // OSM node/8532225822
        "Écoles Publiques Annexes de Bonamoussadi": { lat: 4.0943624, lon: 9.7406499 }, // OSM way/900485478
        "Écoles Publiques de NDOGBONG Groupe I et II": { lat: 4.0512988, lon: 9.7474376 }, // OSM node/3074852966
        "Écoles Publiques de New Bell Bamileke": { lat: 4.0292639, lon: 9.7140966 }, // OSM node/3074852968
        "Écoles Publiques de NKOLOLOUN": { lat: 4.0364031, lon: 9.7174784 }, // OSM node/3074852969
        "EES Bilingue GBSS de Bobongo": { lat: 4.0084787, lon: 9.7403713 }, // OSM node/3074852464
        "El Shadai": { lat: 4.0727440, lon: 9.7407094 }, // OSM node/3074852496
        "Elidens Bilingue Nursary and Primary School Boko": { lat: 3.9967749, lon: 9.7603479 }, // OSM way/300361748
        "EMPB Les Sept Nains": { lat: 4.0182023, lon: 9.7720019 }, // OSM node/3074852465
        "EMPL La Bonté": { lat: 4.0235252, lon: 9.7292107 }, // OSM node/3074852466
        "ENIEG Écoles Maternelles Annexes": { lat: 4.0890956, lon: 9.7391698 }, // OSM node/3074852467
        "ENSET": { lat: 4.0569002, lon: 9.7433991 }, // OSM node/3074852470
        "ENTREE ECOLE MARTERNELLE PRAMAIRE BILINGUE": { lat: 4.0793537, lon: 9.7902302 }, // OSM node/4394185964
        "EPB École Stakis": { lat: 4.0244894, lon: 9.7694810 }, // OSM node/3074852472
        "EPB NISSI": { lat: 4.0234061, lon: 9.7892009 }, // OSM node/3074852471
        "EPIRC": { lat: 4.0583124, lon: 9.7236409 }, // OSM node/3074852473
        "EPL Bilingue La RIVE": { lat: 4.0147807, lon: 9.7321711 }, // OSM node/3074852474
        "EPL La Béthanie": { lat: 4.0867781, lon: 9.7547836 }, // OSM node/3074852475
        "EPL La Destinée": { lat: 4.0243885, lon: 9.7350878 }, // OSM node/3074852476
        "EPL La Rose": { lat: 4.0062412, lon: 9.7629470 }, // OSM node/3074852477
        "EPL Lara": { lat: 4.0414068, lon: 9.7615297 }, // OSM node/3074852478
        "EPL Rivonia": { lat: 4.0139976, lon: 9.7626336 }, // OSM node/3074852479
        "EPLB": { lat: 4.0819373, lon: 9.7564664 }, // OSM node/3074852481
        "EPLB La Promesse": { lat: 4.0159274, lon: 9.7644259 }, // OSM node/3074852480
        "EPM Bilingue Le Reflet": { lat: 4.0095669, lon: 9.7521907 }, // OSM node/3074852483
        "EPM Bilingue LEATA": { lat: 4.0640399, lon: 9.7383309 }, // OSM node/3074852482
        "EPM Bilingue TOUMPING": { lat: 4.0392887, lon: 9.7711839 }, // OSM node/3074852484
        "EPM Joseph le Juste": { lat: 4.0381317, lon: 9.7719772 }, // OSM node/3074852485
        "EPM La Fontaine Diboum II": { lat: 4.0180321, lon: 9.7462102 }, // OSM node/3074852486
        "EPM Ste. Agnés Madagascar": { lat: 4.0261245, lon: 9.7334664 }, // OSM node/3074852487
        "EPMB Cornerstone": { lat: 4.0547308, lon: 9.7752020 }, // OSM node/3074852488
        "ESG ISTA": { lat: 4.0418164, lon: 9.7540229 }, // OSM way/374542439
        "ESIAC": { lat: 4.0448427, lon: 9.7537857 }, // OSM node/3074852493
        "Excellence": { lat: 4.1031077, lon: 9.6457739 }, // OSM way/298313616
        "Fondation Olivia GS Maternelle et Primaire Bilingue": { lat: 4.0196536, lon: 9.7701691 }, // OSM node/3074852500
        "Fondation Pierre Marie DJOKO": { lat: 4.0432499, lon: 9.7549413 }, // OSM node/3074852501
        "Fraternité Modern Bilingual NDS": { lat: 4.0642686, lon: 9.7293100 }, // OSM node/3074852502
        "G.B.H.S. BONASSAMA": { lat: 4.0751372, lon: 9.6860204 }, // OSM node/7816867485
        "Gildo Maria Comforting Catholic School Boko": { lat: 3.9924327, lon: 9.7651165 }, // OSM node/4446073960
        "GROUP SCOLAIR BILINGUE LES COLOMBES": { lat: 4.0796804, lon: 9.7841206 }, // OSM way/441708705
        "Groupe Scolaire": { lat: 4.0851252, lon: 9.7654707 }, // OSM node/3074852508
        "Groupe Scolaire A. Gouelle": { lat: 4.0357636, lon: 9.6832225 }, // OSM node/3074852509
        "Groupe Scolaire Acacias": { lat: 4.0833782, lon: 9.7262650 }, // OSM node/3074852510
        "Groupe Scolaire Bilingue Achouka": { lat: 3.9930895, lon: 9.7568773 }, // OSM node/3074852511
        "Groupe Scolaire Bilingue Bercy": { lat: 4.0041999, lon: 9.8032714 }, // OSM node/4447691247
        "Groupe Scolaire Bilingue BRIQUINY": { lat: 4.0921222, lon: 9.7554525 }, // OSM way/435658125
        "Groupe Scolaire Bilingue de la Sagesse": { lat: 4.0683321, lon: 9.7398499 }, // OSM node/3074852519
        "Groupe Scolaire Bilingue de Ndogpassi": { lat: 4.0070934, lon: 9.7711929 }, // OSM way/889380724
        "Groupe Scolaire Bilingue Émergence": { lat: 4.0628574, lon: 9.6584860 }, // OSM way/303165190
        "Groupe Scolaire Bilingue Ernest EYDI Juliana": { lat: 4.0346068, lon: 9.7568049 }, // OSM node/3074852513
        "Groupe Scolaire Bilingue ÉTOILE D'OR": { lat: 4.0288094, lon: 9.7692772 }, // OSM node/3074973811
        "Groupe scolaire Bilingue La Mère": { lat: 4.1264244, lon: 9.5807732 }, // OSM way/363888976
        "Groupe Scolaire Bilingue la nouvelle Generation de Boko": { lat: 3.9988354, lon: 9.7608886 }, // OSM node/4446073923
        "Groupe Scolaire Bilingue La Pentecôte de BOKO": { lat: 3.9815489, lon: 9.7674824 }, // OSM node/3074852515
        "Groupe Scolaire Bilingue la Reference plus": { lat: 4.0953376, lon: 9.5828728 }, // OSM way/368956902
        "Groupe Scolaire bilingue la reliance": { lat: 4.0835428, lon: 9.6531874 }, // OSM node/4468113302
        "Groupe Scolaire Bilingue Les Brebis de BOKO": { lat: 3.9946561, lon: 9.7703251 }, // OSM node/3074852516
        "Groupe Scolaire bilingue marseillai": { lat: 4.0868475, lon: 9.7439443 }, // OSM way/300108244
        "Groupe Scolaire Bilingue Nouvelle Génération de BOKO": { lat: 3.9952679, lon: 9.7583797 }, // OSM node/3074852517
        "Groupe Scolaire Bilingue Nyabe Bambinos": { lat: 4.0198381, lon: 9.7590162 }, // OSM node/14001148023
        "Groupe Scolaire Bilingue Papyrus": { lat: 4.0826100, lon: 9.7707600 }, // OSM node/13206763249
        "Groupe Scolaire Bilingue Primaire et Maternelle Tonji": { lat: 4.0693037, lon: 9.6613815 }, // OSM way/303167257
        "Groupe Scolaire Bilingue Tuedjo Maman Macho": { lat: 3.9970490, lon: 9.7575033 }, // OSM node/4446073929
        "Groupe Scolaire Bilingue UNIVERSEL": { lat: 4.0025184, lon: 9.7977541 }, // OSM node/4905685821
        "Groupe scolaire billingue la martinière": { lat: 4.0228975, lon: 9.7314173 }, // OSM node/6665818540
        "Groupe Scolaire Bilngue les Fotues": { lat: 4.1047083, lon: 9.6371211 }, // OSM way/448343871
        "Groupe Scolaire CAFRAD": { lat: 4.0687489, lon: 9.7287822 }, // OSM node/3074852521
        "Groupe Scolaire Charles Nguesson": { lat: 4.0704656, lon: 9.6657355 }, // OSM way/303167258
        "Groupe Scolaire Foeje Mandise Mambanda": { lat: 4.0708885, lon: 9.6536517 }, // OSM way/298369498
        "Groupe Scolaire G.S.B Monoma Mbanga Bakoko": { lat: 4.0058154, lon: 9.7951799 }, // OSM way/886714068
        "Groupe Scolaire La Confiance BONAMOUSSADI": { lat: 4.0992191, lon: 9.7362223 }, // OSM node/3074852522
        "Groupe scolaire la Différence": { lat: 4.0821126, lon: 9.7353993 }, // OSM node/7037840485
        "Groupe Scolaire la Madone": { lat: 4.0674001, lon: 9.8022063 }, // OSM node/3074852634
        "Groupe Scolaire La Paternité": { lat: 4.0415271, lon: 9.7234326 }, // OSM node/3074852523
        "Groupe Scolaire La Roche": { lat: 4.0813862, lon: 9.7384063 }, // OSM node/3074852524
        "Groupe Scolaire la TENGA": { lat: 4.0795248, lon: 9.7639000 }, // OSM node/3074852635
        "Groupe Scolaire Laïc Bartheregine": { lat: 3.9964435, lon: 9.7592570 }, // OSM node/4446073936
        "Groupe Scolaire laïc Etienne": { lat: 4.0861540, lon: 9.6548289 }, // OSM node/4468113300
        "Groupe Scolaire Laïque La Manne": { lat: 3.9891648, lon: 9.7651059 }, // OSM node/3074852525
        "Groupe Scolaire le Djione": { lat: 4.0799118, lon: 9.6565626 }, // OSM way/303164866
        "Groupe Scolaire le Grenier": { lat: 4.0866202, lon: 9.7817568 }, // OSM node/3074852636
        "Groupe Scolaire Le Plateau": { lat: 4.0248012, lon: 9.7750706 }, // OSM node/3074852527
        "Groupe Scolaire Moderne Bilingue": { lat: 4.0767654, lon: 9.6622590 }, // OSM way/303216689
        "Groupe Scolaire Moderne Bilingue WAFO": { lat: 4.0870876, lon: 9.7358176 }, // OSM node/3074852528
        "Groupe scolaire Moderne et Bilingue le Parfait": { lat: 4.0709165, lon: 9.6725125 }, // OSM node/4444155068
        "Groupe Scolaire privé laïc Bilingue Madja Boko": { lat: 3.9951895, lon: 9.7630789 }, // OSM way/300371423
        "Groupe Scolaire SABBAT": { lat: 4.1535109, lon: 9.5590208 }, // OSM way/363166493
        "Groupe Scolaire Tatie": { lat: 4.0025688, lon: 9.7665434 }, // OSM way/889376085
        "Groupe Scolaire Tenfa": { lat: 3.9940695, lon: 9.7691575 }, // OSM node/3074852532
        "GSB colette et helene": { lat: 4.1163059, lon: 9.6318676 }, // OSM node/4472464060
        "GSB La Recherche 2": { lat: 4.0671748, lon: 9.7588030 }, // OSM node/3074852504
        "GSB Le Globe": { lat: 4.0182441, lon: 9.7697456 }, // OSM node/3074852505
        "GSB Les Dinosaures": { lat: 4.0684387, lon: 9.7558812 }, // OSM node/3074852506
        "GSB Les Rois Mages": { lat: 4.1005689, lon: 9.7546616 }, // OSM node/3074852507
        "Happy Children": { lat: 4.0707914, lon: 9.6719976 }, // OSM way/303167408
        "Happy Children School": { lat: 4.0872786, lon: 9.6683449 }, // OSM way/303162874
        "HEC": { lat: 4.0253372, lon: 9.6916532 }, // OSM node/3074852637
        "Holy star bilingual school": { lat: 4.0662796, lon: 9.6538594 }, // OSM node/4468111252
        "IAI Annexe de Douala": { lat: 4.0532952, lon: 9.7335477 }, // OSM node/3074852642
        "IESBB": { lat: 4.0635734, lon: 9.7177022 }, // OSM node/8148524221
        "INS KOLOMBO": { lat: 4.0898947, lon: 9.7812238 }, // OSM way/300437826
        "INSAM": { lat: 4.0455434, lon: 9.7368705 }, // OSM node/3074852643
        "INSTAP": { lat: 4.0856440, lon: 9.7545169 }, // OSM node/3074852644
        "Institue Superieure des Techniques Economiques et Comptables": { lat: 4.0962796, lon: 9.5769016 }, // OSM way/368956702
        "institus Africain des enseignements secondaires": { lat: 4.0276297, lon: 9.7916301 }, // OSM node/4447581360
        "Institut Universitaire des Grandes École des tropiques (IUGET)": { lat: 4.0846742, lon: 9.7342660 }, // OSM node/6202524786
        "IPPM": { lat: 4.0523271, lon: 9.7029652 }, // OSM node/3074852647
        "ISAMET": { lat: 4.0429392, lon: 9.7562762 }, // OSM node/3074852648
        "ISGA ISICO": { lat: 4.0649971, lon: 9.7078096 }, // OSM way/457307801
        "ISIG": { lat: 4.0483682, lon: 9.7002724 }, // OSM node/3074852649
        "ISIM": { lat: 4.0858402, lon: 9.7683953 }, // OSM way/300454187
        "ISMA": { lat: 4.0937431, lon: 9.7365226 }, // OSM way/435301382
        "ISMA RTM": { lat: 4.0415604, lon: 9.6940434 }, // OSM node/3074852650
        "IST UCAC": { lat: 4.0558237, lon: 9.7378939 }, // OSM node/3074852651
        "ISTAMA": { lat: 4.0817887, lon: 9.7292813 }, // OSM node/5178318475
        "ISTM École": { lat: 4.0000861, lon: 9.7612429 }, // OSM node/3074852653
        "IVAN Bilingual Primary School": { lat: 4.0914959, lon: 9.6515142 }, // OSM way/298378631
        "Kathy Nursery and Primary School": { lat: 4.0848400, lon: 9.7358956 }, // OSM way/450614578
        "l'aubain": { lat: 4.0812834, lon: 9.7558224 }, // OSM node/4382170120
        "La Bergeronette Bilingue": { lat: 4.0405740, lon: 9.7606213 }, // OSM node/3074852683
        "Ladybird English Primary School Bassa": { lat: 4.0308095, lon: 9.7552151 }, // OSM node/3074852684
        "Le Bambina": { lat: 4.0430426, lon: 9.7565178 }, // OSM node/3074852686
        "Le Fleuron": { lat: 4.0924018, lon: 9.6571840 }, // OSM way/303078213
        "Les Laborieux GSPMB": { lat: 4.0755726, lon: 9.7659725 }, // OSM node/3074852688
        "Manna Bilingual School": { lat: 4.1006569, lon: 9.6264616 }, // OSM node/3046875729
        "Marine Marchande": { lat: 4.0424014, lon: 9.6855307 }, // OSM node/3074852712
        "Memory Bilingual Nursery and Primary School": { lat: 4.0788696, lon: 9.6715767 }, // OSM way/303223911
        "Monde-Uni Bilingual School": { lat: 4.0745916, lon: 9.7522786 }, // OSM node/3074852715
        "Mount Sinai Anglo-Saxon Nursary and Primary School": { lat: 3.9983235, lon: 9.7604019 }, // OSM node/4446073924
        "Mount Zion Bilingual Nursery Primary School": { lat: 4.0732493, lon: 9.6662270 }, // OSM way/303172390
        "New Hope School": { lat: 4.0948013, lon: 9.7765143 }, // OSM way/441137898
        "Ngounou school": { lat: 4.0993287, lon: 9.6396257 }, // OSM node/5671968925
        "Nouveau Espoir": { lat: 4.0546687, lon: 9.7312319 }, // OSM node/3074852717
        "Nouvelle Expression": { lat: 4.0540664, lon: 9.6956126 }, // OSM node/3074852718
        "Nursery and Primary Annex St. Gerard": { lat: 4.0664757, lon: 9.7127528 }, // OSM node/3074852719
        "Nursery and Primary Schools": { lat: 4.0515806, lon: 9.7020801 }, // OSM node/3074852722
        "Peuple Nouveau": { lat: 4.0770961, lon: 9.6662236 }, // OSM way/299460815
        "PLATUS Auto-école": { lat: 4.0710558, lon: 9.7142728 },
        "Pneu Classical English School": { lat: 4.0920510, lon: 9.6747659 }, // OSM way/303079504
        "PriVATE PRIMARY SCHOOL CLAIQUE LA JUVENILE": { lat: 4.0817768, lon: 9.7855591 }, // OSM way/300468621
        "Prosperity Bilingual Primary School": { lat: 4.0104921, lon: 9.7301451 }, // OSM node/3074852726
        "Renaissance Bilingual School": { lat: 4.0951508, lon: 9.6593215 }, // OSM way/303077693
        "Rondpoint Ecole Publique": { lat: 4.0646447, lon: 9.7146459 }, // OSM node/4402519339
        "Russia International school": { lat: 4.0811087, lon: 9.7519723 }, // OSM way/300205780
        "School day Care": { lat: 4.0496466, lon: 9.7397377 }, // OSM node/4416224627
        "Séminaire Saint Paul de Nylon": { lat: 4.0391834, lon: 9.7257695 }, // OSM node/3074852833
        "Seven Intel": { lat: 4.0816693, lon: 9.7277435 }, // OSM node/12752425785
        "SHALOM Complex EMPB": { lat: 4.0483242, lon: 9.7483956 }, // OSM node/3074852727
        "Sikati": { lat: 4.0017600, lon: 9.8180199 }, // OSM node/12753771684
        "Step By Step school": { lat: 4.1128170, lon: 9.6275132 }, // OSM node/12442704602
        "UNIVERSEL Bilingual Nursery and Primary School": { lat: 4.0025433, lon: 9.7977767 }, // OSM node/4893589724
        "Valle Bilingual Nursery and Primary School": { lat: 4.0988541, lon: 9.6510183 }, // OSM way/298381761
        "Youpwe Bilingual School": { lat: 4.0127141, lon: 9.6995834 }, // OSM node/13067902836
// --- HÔPITAUX, CLINIQUES ET SERVICES DE SANTÉ (204 lieux) ---
        "Ad Lucem Hospital Logbessou": { lat: 4.0831988, lon: 9.7837990 }, // OSM way/300482904
        "Africa Pharmacy": { lat: 4.0945104, lon: 9.6474628 }, // OSM node/4740242725
        "Alpha Clinical Health Centre Mambanda": { lat: 4.0720996, lon: 9.6669754 }, // OSM way/299452907
        "Cabinet Biomédical Adonaï": { lat: 4.0185928, lon: 9.7975505 }, // OSM node/8934346417
        "Cabinet de Soins Médicaux": { lat: 4.0374154, lon: 9.7186813 }, // OSM node/3255758369
        "Cabinet de Soins Médicaux l'Expérience": { lat: 4.0790550, lon: 9.7901585 }, // OSM way/300477822
        "Cabinet Dentaire": { lat: 4.0536537, lon: 9.7046385 }, // OSM node/3255758362
        "Cabinet medical chinois": { lat: 4.0719372, lon: 9.6635683 }, // OSM node/4444144982
        "Cabinet Médical Chinois Accupunture-Massage": { lat: 4.0730936, lon: 9.6778316 }, // OSM node/7713399388
        "Camaco CNC": { lat: 4.1131172, lon: 9.5946239 }, // OSM way/409831626
        "Centre cabinet de soins Elim": { lat: 4.0494800, lon: 9.7746232 }, // OSM way/300428274
        "Centre de District de Bangais": { lat: 4.0947880, lon: 9.7650331 }, // OSM node/4389097656
        "Centre de Pneumo Physiologie": { lat: 4.0499636, lon: 9.7041016 }, // OSM way/299613477
        "Centre de Santé Aprosap Bonaberi": { lat: 4.0710239, lon: 9.6705809 }, // OSM way/299460118
        "Centre de Santé Catholique Deo Gratias Douala-Boko": { lat: 3.9904734, lon: 9.7736813 }, // OSM node/3255758384
        "Centre de Santé Cité SIC": { lat: 4.0514337, lon: 9.7310099 }, // OSM node/3255758385
        "Centre de Santé de Japoma": { lat: 4.0328224, lon: 9.8051988 }, // OSM way/300502333
        "Centre de Santé de Nylon Dibom II": { lat: 4.0140738, lon: 9.7476963 }, // OSM way/300148952
        "Centre de Sante de Yassa": { lat: 4.0018199, lon: 9.8047147 }, // OSM node/4447691233
        "Centre de Santé Espoir de Ndobo": { lat: 4.1014522, lon: 9.6348128 }, // OSM way/298310937
        "Centre de Santé et Maternité Sainte Thérèse": { lat: 4.0562057, lon: 9.7741382 }, // OSM node/3255758389
        "Centre de Sante Gromes garage": { lat: 4.0715583, lon: 9.6742121 }, // OSM way/299463789
        "Centre de sante integre (Chantier)": { lat: 4.1348003, lon: 9.5887166 }, // OSM way/368960675
        "Centre de Santé Intégré Bonago": { lat: 4.0384293, lon: 9.6835271 }, // OSM node/3255758386
        "Centre de Santé Intégré de Bekoko": { lat: 4.1149653, lon: 9.5794516 }, // OSM way/363342470
        "Centre de Santé La Passion": { lat: 3.9982019, lon: 9.7655926 }, // OSM way/300397727
        "Centre de Santé La Persévérance": { lat: 3.9791547, lon: 9.7678048 }, // OSM node/3255758387
        "Centre de Santé La Pitié": { lat: 4.0702262, lon: 9.6688988 }, // OSM node/3255758388
        "Centre de Sante le Compassion de Boko": { lat: 3.9948221, lon: 9.7632311 }, // OSM node/4446073961
        "Centre de Santé Le Flambeau": { lat: 4.0680812, lon: 9.7310588 }, // OSM way/299874353
        "Centre de Santé les Glycines": { lat: 4.0306206, lon: 9.7118002 }, // OSM node/3255758390
        "Centre de santé Libération de Bwadibo": { lat: 4.0928853, lon: 9.5818845 }, // OSM way/363331230
        "Centre de Santé Médicalisé de Bonendale": { lat: 4.1124669, lon: 9.6475433 }, // OSM way/301577213
        "Centre de Santé Polyvalent de Boko": { lat: 3.9929636, lon: 9.7628212 }, // OSM way/300367993
        "Centre de santé Saint Augustin": { lat: 4.1435789, lon: 9.5914676 }, // OSM way/363306767
        "Centre de Soins de Santé": { lat: 3.9977024, lon: 9.7494037 }, // OSM way/300205526
        "Centre Hospitalier": { lat: 4.0340637, lon: 9.7061742 }, // OSM way/299607814
        "Centre Médical Camrail": { lat: 4.0449824, lon: 9.7256409 }, // OSM way/299823086
        "Centre Medical d'Arrondissement": { lat: 4.0194970, lon: 9.7322633 }, // OSM way/299876471
        "Centre Médical d'Arrondissement de Bépanda": { lat: 4.0594408, lon: 9.7274013 }, // OSM node/3255758373
        "Centre Médical d'Arrondissement de Bonamoussadi": { lat: 4.0917815, lon: 9.7404983 }, // OSM way/319166310
        "Centre Médical d'Arrondissement de Congo": { lat: 4.0415012, lon: 9.7053440 }, // OSM way/299608920
        "Centre Médical de Bessengué": { lat: 4.0585558, lon: 9.7108211 }, // OSM node/4511233090
        "Centre Médical de la Gendarmerie de Mboppi": { lat: 4.0433570, lon: 9.7162214 }, // OSM node/3255758374
        "Centre médical des capucines": { lat: 4.0217880, lon: 9.7024855 }, // OSM node/5812896019
        "centre médical Dikolo": { lat: 4.0841599, lon: 9.6766052 }, // OSM node/4722286702
        "Centre Medical Islamique de L'union Koumba Bonaberi": { lat: 4.0710484, lon: 9.6697981 }, // OSM node/4444155063
        "Centre Médical La Référence": { lat: 4.0028622, lon: 9.7564140 }, // OSM way/300308133
        "Centre Médical la Solidarité": { lat: 4.0154581, lon: 9.7468309 }, // OSM node/3424944543
        "Centre Médical PK13": { lat: 4.0735437, lon: 9.7924557 }, // OSM way/300469370
        "centre medical pour les maldies du ventre": { lat: 4.0862355, lon: 9.7538575 }, // OSM node/6212293885
        "Centre Medical St Michel": { lat: 3.9972110, lon: 9.7649550 }, // OSM way/300387800
        "Centre Medico Social Horizon 2035": { lat: 3.9961530, lon: 9.7645388 }, // OSM way/300397341
        "Centre Médico Social La Paix": { lat: 4.0954484, lon: 9.7522371 }, // OSM way/300254860
        "Centre Medico-Social Cité SIC": { lat: 4.0523354, lon: 9.7310914 }, // OSM node/3255758372
        "Centre Neuro-Psychiatrique Sainte Jeanne": { lat: 4.0787121, lon: 9.7436545 }, // OSM way/781812750
        "CERAD": { lat: 4.0631475, lon: 9.7143187 }, // OSM node/4465138988
        "Chinecam": { lat: 4.0335625, lon: 9.7091708 }, // OSM node/3255758399
        "Clinic C2T": { lat: 4.0204292, lon: 9.7031042 }, // OSM node/9343810518
        "Clinique Arc-en-ciel": { lat: 4.0894192, lon: 9.7670392 }, // OSM node/3255758400
        "Clinique Chendjou Joseph": { lat: 4.0393096, lon: 9.6941169 }, // OSM way/456257317
        "Clinique Chrisma": { lat: 4.0138932, lon: 9.7332650 }, // OSM node/6547725185
        "Clinique de Chirurgie": { lat: 4.0675581, lon: 9.7105796 }, // OSM way/299694794
        "Clinique De Gaulle": { lat: 4.0251237, lon: 9.7051473 }, // OSM way/299607595
        "Clinique de l'Aéroport": { lat: 4.0200319, lon: 9.7051270 }, // OSM node/3255758405
        "Clinique de la source": { lat: 4.0706064, lon: 9.7184145 }, // OSM node/8148524320
        "Clinique de Tchoumba Julienne": { lat: 4.0964999, lon: 9.6693765 }, // OSM node/3255758404
        "Clinique des Cités": { lat: 4.0856681, lon: 9.7561984 }, // OSM way/450618875
        "Clinique des Rameaux": { lat: 4.0874058, lon: 9.6648434 }, // OSM node/3255758408
        "Clinique l'Oliveraie": { lat: 4.0589034, lon: 9.7038143 }, // OSM node/3255758409
        "Clinique la Bassée": { lat: 4.0970582, lon: 9.7413984 }, // OSM way/300095441
        "Clinique La Régénérescence": { lat: 4.0468130, lon: 9.7315818 }, // OSM way/299875191
        "Clinique Le Berceau": { lat: 4.0574540, lon: 9.7010624 }, // OSM way/299608800
        "Clinique Louis Pasteur": { lat: 4.0551566, lon: 9.7621568 }, // OSM node/3255758401
        "Clinique Médicale": { lat: 4.0254893, lon: 9.7038399 }, // OSM node/3255758402
        "Clinique Necker": { lat: 4.0921817, lon: 9.7448922 }, // OSM node/13943215801
        "Clinique Picardie": { lat: 4.0831098, lon: 9.7567474 }, // OSM way/300319100
        "Clinique Saint François": { lat: 4.0844137, lon: 9.7522241 }, // OSM way/300246788
        "Clinique Saint Nicolas": { lat: 4.0853330, lon: 9.7548565 }, // OSM way/300245219
        "Clinique Saint Thomas": { lat: 4.0736954, lon: 9.6733086 }, // OSM node/3255758403
        "CMA Sodiko": { lat: 4.0978515, lon: 9.6555256 }, // OSM way/298381262
        "Deido Pharmacy": { lat: 4.0608221, lon: 9.7130340 }, // OSM node/4402478172
        "Diet santé": { lat: 4.0404960, lon: 9.6942367 }, // OSM node/4620585791
        "Dispensaire et Maternité Sainte Rita": { lat: 4.0462152, lon: 9.7676444 }, // OSM way/410035724
        "Dispensaire Mission catholique": { lat: 4.1427739, lon: 9.5923960 }, // OSM way/363286101
        "Dispensaire Pouis Pasteur Annexe PK 9": { lat: 4.0471306, lon: 9.7653214 }, // OSM node/4413468293
        "Dispensaire St. Luc": { lat: 4.0068536, lon: 9.7558450 }, // OSM way/300247481
        "Djakoume Phamacy": { lat: 4.0585048, lon: 9.7278217 }, // OSM node/4418786102
        "Evergreen": { lat: 4.0972670, lon: 9.6434541 }, // OSM way/298313821
        "Fondation Médicale": { lat: 4.0518647, lon: 9.7000229 }, // OSM node/3255758414
        "Fondation Medicale Ad Lucem": { lat: 4.0893220, lon: 9.6680481 }, // OSM node/3255758413
        "Fondation Médicale Sarah Eboumbou": { lat: 4.0859800, lon: 9.7400938 }, // OSM node/4333925410
        "Fondation médicale Zaina": { lat: 4.0839388, lon: 9.6510684 }, // OSM node/4468113303
        "Fortune Clinic": { lat: 4.1099689, lon: 9.6215369 }, // OSM node/7816867185
        "Grande Cœur Pharmacie": { lat: 4.0669048, lon: 9.7588481 }, // OSM node/12019758169
        "Hallelujah Clinic": { lat: 4.0906519, lon: 9.6550109 }, // OSM node/5924509985
        "Hôpital Ad Lucem de Bali": { lat: 4.0361711, lon: 9.6994779 }, // OSM node/3255758415
        "Hôpital Catholique Notre Dame de l'Amour": { lat: 4.0786052, lon: 9.7677888 }, // OSM way/319166312
        "Hôpital de Bonamoussadi": { lat: 4.0833421, lon: 9.7252839 }, // OSM way/299831196
        "Hôpital de cardiologie": { lat: 4.1204546, lon: 9.5923715 }, // OSM way/368960274
        "Hôpital de District de Bonassama": { lat: 4.0718497, lon: 9.6858318 }, // OSM way/454385526
        "Hôpital de District de Deido": { lat: 4.0646092, lon: 9.7139113 }, // OSM way/299700922
        "Hôpital De District de la Cité des palmiers": { lat: 4.0519060, lon: 9.7619992 }, // OSM way/300373245
        "Hôpital de District de Logbaba": { lat: 4.0358140, lon: 9.7541755 }, // OSM way/319166315
        "Hôpital de District de New Bell": { lat: 4.0292826, lon: 9.7112203 }, // OSM way/299700904
        "Hôpital de District de Nylon": { lat: 4.0310389, lon: 9.7315948 }, // OSM way/319166316
        "Hôpital des soeurs": { lat: 4.0023275, lon: 9.7631335 }, // OSM way/300370962
        "Hôpital Général de Douala": { lat: 4.0647935, lon: 9.7584833 }, // OSM way/455175975
        "Hôpital Gynéco-Obstétrique et Pédiatrique de Douala": { lat: 3.9894601, lon: 9.7972578 }, // OSM way/375109987
        "Hôpital Laquintinie": { lat: 4.0482010, lon: 9.7031028 }, // OSM node/6239332350
        "Hôpital Militaire": { lat: 4.0338218, lon: 9.6851314 }, // OSM way/299547547
        "Hôpital Protestant Bonaberi CEBEC": { lat: 4.0939026, lon: 9.6530354 }, // OSM way/409973322
        "Hôpital Protestant Cité SIC": { lat: 4.0487119, lon: 9.7276385 }, // OSM node/3255758418
        "Hôpital Santa Héléna": { lat: 4.0574641, lon: 9.7821869 }, // OSM way/300428201
        "La Concorde": { lat: 4.0839733, lon: 9.7380540 }, // OSM node/12739450869
        "La Croissanterie": { lat: 4.0254189, lon: 9.69727 },
        "La Providence": { lat: 4.0872769, lon: 9.6650832 }, // OSM way/298435283
        "Laborex": { lat: 4.0521309, lon: 9.7012446 }, // OSM way/299607302
        "Léproserie de La Dibamba": { lat: 3.9673748, lon: 9.8165942 }, // OSM way/319166318
        "louxia pharmacie": { lat: 4.0310398, lon: 9.7895344 }, // OSM node/4447581363
        "Maternité Saint Paul de Nylon": { lat: 4.0380289, lon: 9.7254494 }, // OSM way/319166319
        "Mboalal": { lat: 4.0492361, lon: 9.7160507 }, // OSM node/11591869366
        "Mboppi Baptist Hospital": { lat: 4.0409142, lon: 9.7163606 }, // OSM way/456644468
        "MINSANTE": { lat: 4.0380883, lon: 9.6833152 }, // OSM way/299539966
        "Nkomba Mambanda Phamarcy": { lat: 4.0711820, lon: 9.6679655 }, // OSM way/299453623
        "Nouveau pharmacie d'Akwa": { lat: 4.0463672, lon: 9.6983813 }, // OSM node/7832097786
        "Novel Medical Center": { lat: 4.0911064, lon: 9.6650381 }, // OSM way/319166320
        "Orphelinat Main dans la Main": { lat: 4.0893505, lon: 9.7394560 }, // OSM node/12753160107
        "PAD Centre Medico-Social": { lat: 4.0661198, lon: 9.7038505 }, // OSM way/299608993
        "People's pharmacy PK 8": { lat: 4.0472540, lon: 9.7594862 }, // OSM node/4413468087
        "Phamacie de l'Amour": { lat: 4.0957729, lon: 9.6510038 }, // OSM node/4523809419
        "Phamacie de l'Horizon": { lat: 4.0660691, lon: 9.7293575 }, // OSM way/442604623
        "Pharmacie Akwa-Nord": { lat: 4.0733526, lon: 9.7168246 }, // OSM way/456090655
        "Pharmacie Axiale": { lat: 4.0707651, lon: 9.7187070 }, // OSM way/299769716
        "Pharmacie Bell": { lat: 4.0358998, lon: 9.6941275 }, // OSM node/967892138
        "PHARMACIE CARREFOUR PK11": { lat: 4.0510887, lon: 9.7767535 }, // OSM way/410034588
        "Pharmacie Carrefour Z": { lat: 4.0545973, lon: 9.7495663 }, // OSM node/6681130985
        "Pharmacie de Bonambappe": { lat: 4.0738794, lon: 9.6760028 }, // OSM node/7713430785
        "Pharmacie de Bonapriso": { lat: 4.0245088, lon: 9.6987122 }, // OSM node/8118627917
        "Pharmacie de Côte": { lat: 4.0404472, lon: 9.6934536 }, // OSM node/4525298987
        "Pharmacie de Douala": { lat: 4.0458593, lon: 9.6992217 }, // OSM node/6633200985
        "Pharmacie de Grace": { lat: 4.0725379, lon: 9.6685079 }, // OSM node/4442370288
        "Pharmacie de l'Harmonie": { lat: 4.0828583, lon: 9.7200695 }, // OSM way/457299351
        "Pharmacie De La Charité": { lat: 4.0423039, lon: 9.7154682 }, // OSM node/13760089522
        "Pharmacie de la Garde": { lat: 4.0622453, lon: 9.7861281 }, // OSM node/14062516114
        "Pharmacie de la Jouvence": { lat: 4.0507694, lon: 9.6982090 }, // OSM node/4543647557
        "Pharmacie de La République PK14": { lat: 4.0782897, lon: 9.7934699 }, // OSM way/300477787
        "Pharmacie de la Rive": { lat: 4.0678133, lon: 9.7126033 }, // OSM node/4340980389
        "Pharmacie de la trinite": { lat: 4.0543108, lon: 9.7005790 }, // OSM node/6641237786
        "Pharmacie de Logbaba": { lat: 4.0322434, lon: 9.7667239 }, // OSM node/13059458386
        "Pharmacie de Logpom": { lat: 4.0827900, lon: 9.7705000 }, // OSM node/13206776830
        "Pharmacie de Ndobo": { lat: 4.0943965, lon: 9.6430018 }, // OSM way/409970886
        "Pharmacie de Palmier": { lat: 4.0447129, lon: 9.6866806 }, // OSM node/4402748924
        "Pharmacie de Rocher": { lat: 4.0486982, lon: 9.7408878 }, // OSM way/300103488
        "Pharmacie de salen": { lat: 4.0984116, lon: 9.7369068 }, // OSM way/300008634
        "Pharmacie de Yassa": { lat: 3.9996216, lon: 9.8027194 }, // OSM node/12737638244
        "Pharmacie des Hopitaux": { lat: 4.0486785, lon: 9.7011281 }, // OSM way/457419049
        "Pharmacie du Boulevard": { lat: 4.0229747, lon: 9.7938086 }, // OSM node/4447581354
        "Pharmacie du Pont": { lat: 4.0708559, lon: 9.6828074 }, // OSM node/7713315091
        "Pharmacie Gabriel": { lat: 4.0594944, lon: 9.7244152 }, // OSM way/299821220
        "Pharmacie Joss": { lat: 4.0421376, lon: 9.6870513 }, // OSM node/1217636098
        "Pharmacie KD": { lat: 4.0668533, lon: 9.7091293 }, // OSM node/4393873409
        "Pharmacie Kotto": { lat: 4.0917918, lon: 9.7496647 }, // OSM way/300204108
        "Pharmacie La Concorde": { lat: 4.0550517, lon: 9.6989115 }, // OSM way/455843766
        "Pharmacie La Coupole": { lat: 4.0636394, lon: 9.7144100 }, // OSM node/4402478176
        "Pharmacie la patience": { lat: 4.0811236, lon: 9.7471699 }, // OSM node/4382447689
        "Pharmacie La Shekinah": { lat: 4.0022331, lon: 9.7619248 }, // OSM way/300367521
        "Pharmacie la Vita": { lat: 4.0361231, lon: 9.7627081 }, // OSM node/4414657921
        "Pharmacie Lamarine": { lat: 4.0634896, lon: 9.7060059 }, // OSM node/4355986394
        "Pharmacie Les Merveilles": { lat: 4.0414660, lon: 9.7453275 }, // OSM node/4414699603
        "Pharmacie Lilias": { lat: 4.0698331, lon: 9.7261406 }, // OSM node/4402711544
        "Pharmacie Makepe": { lat: 4.0848383, lon: 9.7552636 }, // OSM node/4475378856
        "Pharmacie Mondial": { lat: 4.0579721, lon: 9.7103307 }, // OSM way/457396216
        "Pharmacie notre dame des victoire": { lat: 4.0869821, lon: 9.7650562 }, // OSM node/4386655701
        "Pharmacie Nouvelle": { lat: 4.0483093, lon: 9.6944746 }, // OSM node/4523355882
        "Pharmacie Olympique": { lat: 4.0599154, lon: 9.7022587 }, // OSM way/410257559
        "Pharmacie PK8": { lat: 4.0462689, lon: 9.7536397 }, // OSM node/4464016533
        "Pharmacie Royale": { lat: 4.0272689, lon: 9.7039800 }, // OSM node/12750491972
        "Pharmacie Shell": { lat: 4.0087858, lon: 9.7421991 }, // OSM node/13311229538
        "Pharmacie Sipen": { lat: 4.0326219, lon: 9.7253427 }, // OSM node/13311222570
        "Pharmacie St Pierre": { lat: 4.0145345, lon: 9.7286746 }, // OSM node/13424594989
        "Pharmacy Cosmos Sante": { lat: 4.0461071, lon: 9.7322225 }, // OSM way/299887223
        "Pharmacy de Ndog-passi axe-lourd": { lat: 4.0048605, lon: 9.7549902 }, // OSM node/4413468071
        "Pharmacy ESSEC": { lat: 4.0532982, lon: 9.7359075 }, // OSM node/4418786088
        "Pharmacy Gabriel": { lat: 4.0597963, lon: 9.7248179 }, // OSM node/4419001712
        "Pharmacy la Vita Nyalla": { lat: 4.0337102, lon: 9.7835023 }, // OSM node/4415137600
        "Pharmacy Sante pour tous": { lat: 4.0520481, lon: 9.7194109 }, // OSM node/4419001723
        "Pharmarcie de la cité des palmiers": { lat: 4.0528334, lon: 9.7616632 }, // OSM node/5807235206
        "Plateforme de Diagnostic Médical de Douala": { lat: 4.0825605, lon: 9.7266139 }, // OSM node/5178318476
        "Polyclinique": { lat: 4.0899185, lon: 9.6601090 }, // OSM way/455148248
        "Polyclinique Bonanjo": { lat: 4.0390662, lon: 9.6875692 }, // OSM node/3255758427
        "polyclinique Chrisma": { lat: 3.9987403, lon: 9.7655980 }, // OSM node/9708931917
        "Polyclinique Daah Njiabi": { lat: 4.0565042, lon: 9.7086292 }, // OSM way/299704251
        "Polyclinique de Poitiers": { lat: 4.0464647, lon: 9.6992475 }, // OSM node/4524631890
        "Polyclinique Idimed": { lat: 4.0278133, lon: 9.7037793 }, // OSM node/3255758428
        "Polyclinique Soppo Priso": { lat: 4.0291522, lon: 9.6953591 }, // OSM node/3255758429
        "Presbyterian Health Center": { lat: 4.0700114, lon: 9.7216093 }, // OSM node/3255758430
        "Saint Ange": { lat: 4.0243575, lon: 9.6981701 }, // OSM node/6004672985
        "Saint Padre Pio Hospital": { lat: 4.0757699, lon: 9.7176932 }, // OSM way/456089133
        "Team @ Solutions (T@S)": { lat: 4.0606771, lon: 9.7191735 }, // OSM node/6990209329
        "UBI PHARM": { lat: 4.0343732, lon: 9.7359066 }, // OSM way/410217040
        "UNHCR": { lat: 4.0215984, lon: 9.7068179 }, // OSM node/5574513438
        "Wisdom Health Care Center": { lat: 4.0965418, lon: 9.6563262 }, // OSM way/298377550
        "Wisdom healthcare center": { lat: 4.0934291, lon: 9.6220286 }, // OSM way/364139738
// --- MARCHÉS PUBLICS ET GRANDS COMMERCES (92 lieux) ---
        "Ako's": { lat: 4.1091313, lon: 9.6221161 },
        "Alimentation de la Pirogue": { lat: 4.1151761, lon: 9.5772534 },
        "Alimentation Pako": { lat: 4.1001253, lon: 9.7503584 },
        "BAO": { lat: 4.0898767, lon: 9.7397594 }, // OSM node/12753135524
        "Barack": { lat: 4.0370087, lon: 9.7257172 },
        "Biscuit line Mboppi": { lat: 4.0467496, lon: 9.7150465 },
        "Bonus": { lat: 4.0443004, lon: 9.7430116 },
        "Brioche Dorée": { lat: 4.0962371, lon: 9.7358002 },
        "Brocante": { lat: 4.0877735, lon: 9.6639514 }, // OSM node/4449200637
        "Carrefour Casino": { lat: 4.0335372, lon: 9.7190464 }, // OSM node/732151944
        "Carrefour Market Ancien Dalip": { lat: 4.0457696, lon: 9.6980339 }, // OSM way/456185279
        "Carrefour Market Logpom": { lat: 4.0861180, lon: 9.7671557 }, // OSM node/11290665469
        "Casino": { lat: 4.0234911, lon: 9.6976064 }, // OSM way/457509220
        "Centre commercial Chinois": { lat: 4.0516617, lon: 9.6960085 }, // OSM node/4527191480
        "CFAO Equipement": { lat: 4.0676380, lon: 9.6829794 }, // OSM way/299544316
        "China Mall": { lat: 4.0734632, lon: 9.7930551 }, // OSM node/11419797269
        "China Mall ancien CCC": { lat: 4.0350374, lon: 9.7413409 }, // OSM way/410215670
        "China Mall pk13": { lat: 4.0730011, lon: 9.7929899 }, // OSM node/11290668669
        "COAF": { lat: 4.0602507, lon: 9.7126076 },
        "Complexe Santa Lucia": { lat: 4.0498891, lon: 9.733371 },
        "Das market": { lat: 4.0683681, lon: 9.7221214 },
        "Délices": { lat: 4.0513028, lon: 9.6956510 }, // OSM node/2608216906
        "Divkaran": { lat: 4.0470912, lon: 9.6959717 }, // OSM node/4523625593
        "Domino": { lat: 4.0864642, lon: 9.7626657 }, // OSM node/11290658470
        "Douala Grand Mall": { lat: 4.0231292, lon: 9.7198377 }, // OSM way/868861432
        "Eco Marché": { lat: 4.0615935, lon: 9.7003121 }, // OSM way/299607109
        "ENTREE MARCHE POULET": { lat: 4.0776293, lon: 9.7935196 }, // OSM node/4394185987
        "Ets Progrès Plus": { lat: 4.0429376, lon: 9.7138036 }, // OSM node/13760089517
        "FABRIQUE DE PAIN": { lat: 4.0932854, lon: 9.6405623 },
        "Fleur de Sel": { lat: 4.0287846, lon: 9.6969981 },
        "FOKOU SARL": { lat: 4.0598785, lon: 9.6995633 }, // OSM way/410257551
        "Fruit Cam SARL": { lat: 4.0528434, lon: 9.6953190 }, // OSM way/299547780
        "Garmin Store": { lat: 4.0422101, lon: 9.6948382 }, // OSM node/3257362343
        "Grand Mall Douala": { lat: 4.0230104, lon: 9.7196863 }, // OSM node/13250348974
        "Groupe Référence SARL": { lat: 4.0414329, lon: 9.7408557 }, // OSM way/300106378
        "Guichet Unique des opérations du Commerce Extérieur": { lat: 4.0451132, lon: 9.6853192 },
        "Home Center": { lat: 4.0928462, lon: 9.7461335 }, // OSM node/14031657936
        "Kadji Square": { lat: 4.0351268, lon: 9.6940930 }, // OSM way/394925790
        "L'Atrium": { lat: 4.0470549, lon: 9.6897307 }, // OSM way/394955879
        "La Baguette Française": { lat: 4.0855068, lon: 9.7571112 },
        "Le Bazar de Babenga": { lat: 4.1127577, lon: 9.5765786 },
        "Leader Price": { lat: 4.0553845, lon: 9.6949942 }, // OSM node/2608217061
        "LES DELICES": { lat: 4.0530367, lon: 9.6950379 },
        "Magasin": { lat: 4.0963704, lon: 9.5840592 }, // OSM way/369132558
        "Magasin Abandonne": { lat: 4.1028308, lon: 9.5737829 }, // OSM way/369132557
        "marché ancien 3 eme level 0": { lat: 4.040983, lon: 9.701491 },
        "Marché Central de Douala": { lat: 4.0358140, lon: 9.7055830 }, // OSM way/230105347
        "Marché Cité des Palmiers": { lat: 4.0523887, lon: 9.7641123 }, // OSM way/454557578
        "Marché Congo": { lat: 4.0405134, lon: 9.7036576 }, // OSM way/455844761
        "Marché de Bonamoussadi": { lat: 4.0933329, lon: 9.7378966 }, // OSM way/450614579
        "Marché de Bonassama": { lat: 4.0719488, lon: 9.6870095 }, // OSM way/454505941
        "Marché du rail Ngwele": { lat: 4.0941044, lon: 9.6475231 }, // OSM way/456102684
        "Marché Grand Hangar": { lat: 4.0834715, lon: 9.6610600 }, // OSM way/454390361
        "Marché Logpom": { lat: 4.0853807, lon: 9.7649594 }, // OSM way/457411419
        "Marché Madagascar": { lat: 4.0275348, lon: 9.7342420 }, // OSM way/454405514
        "Marché Mboppi": { lat: 4.0467959, lon: 9.7148621 }, // OSM way/454516520
        "Marché Monkam de Ndokoti": { lat: 4.0446197, lon: 9.7442102 }, // OSM way/454527118
        "Marché New Deïdo": { lat: 4.0571379, lon: 9.7156619 }, // OSM way/230089937
        "Marché Nkololoun": { lat: 4.0364676, lon: 9.7117104 }, // OSM way/230105349
        "Marché Oignon": { lat: 4.0310337, lon: 9.7177034 }, // OSM way/455805288
        "Marché PK10": { lat: 4.0490444, lon: 9.7727040 }, // OSM way/855912602
        "Marché pk12": { lat: 4.0627582, lon: 9.7862998 }, // OSM node/4413360079
        "Marché SAKER": { lat: 4.0666740, lon: 9.7090998 }, // OSM node/4393873408
        "Marché Sandaga": { lat: 4.0615389, lon: 9.7025470 }, // OSM way/451411193
        "Marché Tanko": { lat: 4.0970263, lon: 9.6527903 }, // OSM way/449371638
        "Melvin plot": { lat: 4.0312312, lon: 9.8090197 },
        "Menoua Bus Agency": { lat: 4.0668661, lon: 9.7256495 }, // OSM node/4464961875
        "Mini Marche chez MADO": { lat: 4.0903583, lon: 9.5830152 },
        "Moulin de France": { lat: 4.0490689, lon: 9.6944263 },
        "MULTI-SERVICES SARL": { lat: 4.0826203, lon: 9.7456059 },
        "Niki Gros": { lat: 4.0469030, lon: 9.6991173 }, // OSM node/4535708988
        "Orange": { lat: 4.055875, lon: 9.6988768 },
        "Petit Marché": { lat: 4.0539550, lon: 9.7360512 }, // OSM way/299932012
        "Petit Marché Akwa Nord": { lat: 4.0825175, lon: 9.7188840 }, // OSM node/4393873431
        "Petit marché Logbaba": { lat: 4.0372655, lon: 9.7588885 }, // OSM node/4540317364
        "petit marché nyalla": { lat: 4.0321646, lon: 9.7888874 }, // OSM node/4447581364
        "Q&J Cameroun SARL": { lat: 4.0427907, lon: 9.7138775 }, // OSM node/13760089518
        "restauration Book Shop": { lat: 4.0985199, lon: 9.6438739 }, // OSM node/4472439393
        "Shopping": { lat: 4.0875574, lon: 9.6638765 }, // OSM way/298435556
        "Sipal": { lat: 4.0490351, lon: 9.6955368 }, // OSM node/8786796420
        "Spar": { lat: 4.0472423, lon: 9.6897444 }, // OSM node/3978403580
        "Supermarché": { lat: 4.0471816, lon: 9.7297791 }, // OSM way/299876060
        "Supermarché KADO": { lat: 4.0262634, lon: 9.7005849 }, // OSM node/9083918817
        "Supermarché Le Bouquet F.P.": { lat: 4.0441472, lon: 9.7440436 }, // OSM node/4510782405
        "TOTAL Grand MALL": { lat: 4.0249662, lon: 9.7203478 }, // OSM node/9151890917
        "Touristique Express": { lat: 4.0339417, lon: 9.7399531 }, // OSM node/14452105380
        "Vita Shop": { lat: 4.0678118, lon: 9.7108955 }, // OSM node/4393873412
        "Vitashop/Generfop": { lat: 4.0922654, lon: 9.6558544 }, // OSM node/4740242323
        "World's Cars Industry": { lat: 4.0267905, lon: 9.7206744 },
        "Zapror": { lat: 4.0926738, lon: 9.7504361 },
        "Zepol": { lat: 4.0528754, lon: 9.697459 },
// --- SUPERMARCHÉS ET GRANDS COMMERCES (21 lieux) ---
        "Asobo bakery 1": { lat: 4.0993405, lon: 9.6398035 },
        "Boulangerie Belavie Ndokoti": { lat: 4.0449561, lon: 9.7505908 },
        "Boulangerie d'Akwa": { lat: 4.0428146, lon: 9.7082416 },
        "boulangerie jeska": { lat: 4.087705, lon: 9.6462121 },
        "Boulangerie Lycee": { lat: 4.0850705, lon: 9.6670782 },
        "Boulangerie Mado": { lat: 4.0583294, lon: 9.7274538 },
        "Boulangerie Meno": { lat: 4.0636057, lon: 9.7072156 },
        "Boulangerie Ndogpassi 3": { lat: 3.9987391, lon: 9.7647887 },
        "Boulangerie Pâtisserie de Malangue": { lat: 4.0652002, lon: 9.7609194 },
        "Boulangerie Patisserie Exclusive Mambanda": { lat: 4.0712292, lon: 9.668571 },
        "Boulangerie Patricia": { lat: 4.0812075, lon: 9.7197619 },
        "Boulangerie Rico": { lat: 4.0711381, lon: 9.6688615 },
        "Boulangerie Saker Akwa": { lat: 4.0476881, lon: 9.7002531 },
        "Boulangerie Saker PK 10": { lat: 4.0484975, lon: 9.7717039 },
        "Boulangerie St Joseph": { lat: 3.99997, lon: 9.7645631 },
        "Boulangerie Zepol": { lat: 4.0546369, lon: 9.6978848 },
        "Douala Square": { lat: 4.0029008, lon: 9.7622248 },
        "GLACIER DOUCEUR BIO": { lat: 4.0538593, lon: 9.6937328 },
        "Sorepco": { lat: 4.0506538, lon: 9.7020702 },
        "Sorepco S.A - agence de Ndoppassi 3": { lat: 4.0084216, lon: 9.7460029 },
        "street beignets": { lat: 4.0421123, lon: 9.6946394 },
// --- STATIONS-SERVICE ET ÉNERGIE (33 lieux) ---
        "Afrigaz": { lat: 4.0860991, lon: 9.6660779 }, // OSM node/4449200634
        "agence ENEO": { lat: 4.0890738, lon: 9.741281 },
        "Alpha oil": { lat: 4.0607990, lon: 9.7847000 }, // OSM node/4413360078
        "AMT Oil Base": { lat: 4.0137200, lon: 9.6723423 }, // OSM way/230085970
        "Bloc Sonel": { lat: 4.0877517, lon: 9.7470551 },
        "Cameroon Water Utilities Corporation (Camwater)": { lat: 4.031842, lon: 9.6903358 },
        "Camgaz": { lat: 4.0539303, lon: 9.6964364 }, // OSM way/299539662
        "Camwater (Bâtiment Annexe)": { lat: 4.0318791, lon: 9.6907431 },
        "Camwater agence de Deido": { lat: 4.0660522, lon: 9.7160113 },
        "Camwater Batiment Annexe 2": { lat: 4.0320582, lon: 9.6905857 },
        "Citizen's Oil": { lat: 4.0831716, lon: 9.7832263 }, // OSM way/300468079
        "Complex-Oil": { lat: 4.0951322, lon: 9.6412715 }, // OSM way/409963452
        "Delta Petroleum": { lat: 4.0331378, lon: 9.8235836 }, // OSM way/409817341
        "Direction ENEO": { lat: 4.0261482, lon: 9.6915439 }, // OSM way/299538022
        "ENEO": { lat: 4.0378636, lon: 9.6925122 }, // OSM node/4181682789
        "EUROIL": { lat: 4.1604020, lon: 9.5800811 }, // OSM way/369139901
        "FME gaz": { lat: 4.0664455, lon: 9.6839199 }, // OSM way/409991121
        "Green Oil": { lat: 4.0049324, lon: 9.8577789 }, // OSM way/652103478
        "L'Etoile Club": { lat: 4.0533968, lon: 9.6982820 }, // OSM way/299607816
        "Motel Étoile": { lat: 4.0789500, lon: 9.7533734 }, // OSM way/300246937
        "Neptune Oil": { lat: 4.0962662, lon: 9.6535277 }, // OSM way/409975080
        "Oilibya Bonamoussadi": { lat: 4.0851023, lon: 9.7333340 }, // OSM node/2993783984
        "Oilibya Bonapriso": { lat: 4.0321676, lon: 9.6953425 }, // OSM way/410004193
        "Oilibya Ndokoti": { lat: 4.0491801, lon: 9.7402691 }, // OSM way/300109525
        "Petroleum": { lat: 4.0094000, lon: 9.8729480 }, // OSM node/12737636950
        "Petrolex Bojongo": { lat: 4.1024883, lon: 9.6289909 }, // OSM way/409954398
        "Rata Petroleum": { lat: 4.0889770, lon: 9.6606343 }, // OSM way/409976533
        "SOCAMIT OIL": { lat: 4.1166574, lon: 9.5901054 }, // OSM way/369093877
        "Station service Blessing": { lat: 4.1290262, lon: 9.5800871 }, // OSM way/369125452
        "Station service CITIZEN": { lat: 4.1332651, lon: 9.5772648 }, // OSM way/369125454
        "Station servixe First oil": { lat: 4.0717991, lon: 9.7181834 }, // OSM node/8148288221
        "Unité de production de gaz naturel de Ndogpassi": { lat: 4.0191432, lon: 9.7567148 }, // OSM way/457975123
        "Water tower Bonabéri": { lat: 4.0960528, lon: 9.654858 },
// --- TRANSPORT ET GARES (76 lieux) ---
        "Aéroport international de Douala": { lat: 4.0129554, lon: 9.7216091 }, // OSM way/274896463
        "Agence de voyage Papa Ngassi": { lat: 4.0641058, lon: 9.7168163 },
        "Ancien Aéroport": { lat: 4.0147686, lon: 9.7076900 }, // OSM node/957643674
        "Autoroute de l'Aviation": { lat: 4.0200490, lon: 9.7184318 }, // OSM way/97685782
        "Avenir Voyage": { lat: 4.0569862, lon: 9.709004 },
        "Avenue du Docteur Jamot (N° 1.407)": { lat: 4.0391600, lon: 9.7062589 }, // OSM way/998979343
        "Avenue du Géneral de Gaulle(N°1.051)": { lat: 4.0133988, lon: 9.7073928 }, // OSM way/59067775
        "Avenue Japoma": { lat: 4.0476395, lon: 9.7609588 }, // OSM way/457491880
        "Boulangerie de la Gare": { lat: 4.0957439, lon: 9.6508625 },
        "Boulevard de l'Unité": { lat: 4.0469573, lon: 9.7175959 }, // OSM way/229923495
        "Boulevard de la Liberté": { lat: 4.0613742, lon: 9.7040277 }, // OSM way/229919716
        "Brussels Airlines": { lat: 4.0431282, lon: 9.6884184 },
        "buca voyage Douala": { lat: 4.0352274, lon: 9.7147532 },
        "BUCAVOYAGES": { lat: 4.0420577, lon: 9.7160655 }, // OSM node/5921497786
        "CAMAIRCO": { lat: 4.041679, lon: 9.6873837 },
        "Campost": { lat: 4.0436847, lon: 9.6858767 }, // OSM way/299538711
        "Campost Akwa": { lat: 4.0453401, lon: 9.6935991 }, // OSM way/299550534
        "Camrad Voyage": { lat: 4.0717377, lon: 9.7291350 }, // OSM way/299884957
        "Centre des imports bonaberi": { lat: 4.0801381, lon: 9.6692295 }, // OSM node/5994642787
        "Danye voyage": { lat: 4.0406844, lon: 9.7358937 },
        "Destiny Voyage": { lat: 4.0710365, lon: 9.7295584 }, // OSM way/299875376
        "Direction Générale Port Autonome de Douala": { lat: 4.0446619, lon: 9.6847785 },
        "Douala International Airport": { lat: 4.0159591, lon: 9.7153711 }, // OSM way/936493148
        "Eglise Catholique Omnisport": { lat: 4.0509403, lon: 9.7185459 }, // OSM way/299769856
        "Eminence Voyages": { lat: 4.0554342, lon: 9.6987084 },
        "Feric Voyage": { lat: 4.0716582, lon: 9.7267221 },
        "FineXs Voyage": { lat: 4.0437256, lon: 9.7023884 }, // OSM node/4369209992
        "First African Logistics": { lat: 4.0671759, lon: 9.7119148 }, // OSM way/410044613
        "Gare Routière de Bonaberi": { lat: 4.0975410, lon: 9.6537178 }, // OSM way/449371637
        "Gare Routière de Mboppi": { lat: 4.0418005, lon: 9.7167699 }, // OSM way/456644454
        "Gare routière de Yapaki": { lat: 4.1160608, lon: 9.5895960 }, // OSM way/369337762
        "Gare Routière Touristique": { lat: 4.0437158, lon: 9.7011895 }, // OSM way/339170958
        "General express voyages Douala": { lat: 4.0421783, lon: 9.7155879 },
        "Général Voyage": { lat: 4.0716261, lon: 9.7264874 },
        "General Voyages": { lat: 4.0951584, lon: 9.6501222 },
        "Global Cargo": { lat: 4.0376169, lon: 9.7109063 }, // OSM node/4781209821
        "Global voyage": { lat: 4.0701161, lon: 9.7257005 },
        "Hotel Le Sportif": { lat: 4.0211581, lon: 9.7026992 }, // OSM way/299616388
        "Hotel Porte Maillot": { lat: 3.9999355, lon: 9.7648606 }, // OSM node/4298953600
        "Hotel Sportif Bassa VIP": { lat: 4.0378934, lon: 9.7499700 }, // OSM way/410049696
        "Hunter Sgare": { lat: 4.0106422, lon: 9.7313205 }, // OSM way/299875587
        "JM Travels": { lat: 4.0494102, lon: 9.6968773 },
        "Jully Voyages": { lat: 4.0554959, lon: 9.6987475 },
        "Kenya airways": { lat: 4.0435337, lon: 9.6883148 },
        "Mens Travels": { lat: 4.087986, lon: 9.7436016 },
        "MINPOSTEL": { lat: 4.0438265, lon: 9.6858005 }, // OSM way/299544380
        "Nouvel Aéroport": { lat: 4.0110463, lon: 9.7211998 }, // OSM node/957643666
        "nouvelle route": { lat: 4.0698078, lon: 9.6852358 }, // OSM way/59070777
        "Pacific Voyage": { lat: 4.0681007, lon: 9.7250758 },
        "Poste téléphonique": { lat: 4.1123414, lon: 9.6449413 }, // OSM node/4437403984
        "Princesse voyage": { lat: 4.0420385, lon: 9.7167836 },
        "Rondpoint Omnisport": { lat: 4.0495733, lon: 9.7184212 }, // OSM node/4419001726
        "Route Camp Yabassi": { lat: 4.0399595, lon: 9.7113068 }, // OSM way/856834869
        "Route de Japoma": { lat: 4.0352064, lon: 9.8132383 }, // OSM way/855832344
        "Route Logbaba-cité des Palmiers": { lat: 4.0459453, lon: 9.7603157 }, // OSM way/611242323
        "Rue de Deido Bassa(N°1.878)": { lat: 4.0578677, lon: 9.7285245 }, // OSM way/229554709
        "Sénégal Airlines": { lat: 4.0432513, lon: 9.6883781 },
        "Street into scolaire bilingue Celine New Town aeroport": { lat: 4.0099569, lon: 9.7362826 }, // OSM node/4413468050
        "The true Church of God Cameroon": { lat: 4.1031738, lon: 9.6304261 }, // OSM way/298310888
        "The True Church of God Mambanda": { lat: 4.0696752, lon: 9.6635868 },
        "TOTAL Aéroport Dla": { lat: 4.0155083, lon: 9.7267159 }, // OSM node/9151331817
        "TOTAL Gare Bassa": { lat: 4.0421846, lon: 9.7445008 }, // OSM node/9152236717
        "Trans Universel Voyages": { lat: 4.056092, lon: 9.6988436 },
        "Transcam Voyage": { lat: 4.042204, lon: 9.7089188 },
        "Transporteurs Kousseri": { lat: 4.0389023, lon: 9.7030989 }, // OSM node/6640575285
        "Trésor Voyages": { lat: 4.0728966, lon: 9.7250137 }, // OSM node/4464961876
        "True Church of God": { lat: 4.0826269, lon: 9.7843135 }, // OSM way/300468579
        "Y.M Transit": { lat: 4.0463781, lon: 9.699356 },
// --- ADMINISTRATIONS ET DIPLOMATIE (71 lieux) ---
        "Hôtel de ville Douala IV": { lat: 4.0701733, lon: 9.6844972 }, // OSM way/299537305
        "Affaires Maritimes": { lat: 4.0422698, lon: 9.6855745 }, // OSM way/299547704
        "Agence DHL": { lat: 4.0951050, lon: 9.7411523 }, // OSM node/4332529897
        "Ancienne Chefferie Bomono-ba-Mbengue 1": { lat: 4.1381511, lon: 9.5914673 }, // OSM way/363306897
        "Bar Ambassade Tshu fong": { lat: 4.0725500, lon: 9.6552414 }, // OSM way/298373419
        "Bet X Building": { lat: 4.0592630, lon: 9.7241862 }, // OSM node/4419001716
        "Campus France Douala": { lat: 4.0515668, lon: 9.6964713 },
        "CAMTEL Cameroon": { lat: 4.0598608, lon: 9.7262514 }, // OSM node/4419001708
        "CAMTEL head office": { lat: 4.0610493, lon: 9.7270706 },
        "CARBAP": { lat: 4.0388319, lon: 9.6864140 }, // OSM way/299538464
        "Centre d'Etat Civil spécial": { lat: 4.1433677, lon: 9.5917199 }, // OSM way/363306411
        "Centre des affaires maritimes": { lat: 4.0447560, lon: 9.6851312 }, // OSM node/5451218321
        "centre état civil": { lat: 4.0783635, lon: 9.7321416 }, // OSM node/4397256994
        "Centre Spécial d'État Civil d'Akwa Nord": { lat: 4.0782647, lon: 9.7181483 }, // OSM way/299768100
        "Chambre d'Agriculture": { lat: 4.0381308, lon: 9.6869816 }, // OSM way/299539439
        "Chambre de Commerce": { lat: 4.0450273, lon: 9.6859885 }, // OSM way/299546736
        "Chefferie de Babenga": { lat: 4.1131754, lon: 9.5764200 }, // OSM way/368949542
        "Chefferie de Bekoko": { lat: 4.1183491, lon: 9.5761715 }, // OSM way/363342660
        "Chefferie de Biendende": { lat: 4.1559345, lon: 9.6406793 }, // OSM way/363166906
        "Chefferie de Bomono-ba-Jedou": { lat: 4.1570677, lon: 9.6146801 }, // OSM way/368950070
        "Chefferie de Bonadinde": { lat: 4.1475769, lon: 9.6267697 }, // OSM way/363172785
        "Délégation régionale ELECAM Littoral": { lat: 4.0617921, lon: 9.7086144 },
"Délégation régionale du ministère des Travaux publics": { lat: 4.0444907, lon: 9.7411005 },
"Chefferie du Bloc D Boko-Carrière": { lat: 3.9929563, lon: 9.7652008 },
"Chefferie Bloc C Boko-Carrière": { lat: 3.9939478, lon: 9.7627601 },
"Chefferie Nzong": { lat: 4.0697116, lon: 9.7252023 },
"Chefferie traditionnelle de Kotto-Bassa": { lat: 4.0950361, lon: 9.7567710 },
        "Chefferie Canton Bele-Bele Sodiko": { lat: 4.0981875, lon: 9.6508362 },
"Chefferie de Njobwele": { lat: 4.1987736, lon: 9.6511925 },
        "Palais de Justice": { lat: 4.0436836, lon: 9.6865280 },
"Sureté Nationale": { lat: 4.0346016, lon: 9.6874668 },
"Deuxième Région de Gendarmerie": { lat: 4.0353581, lon: 9.6880227 },
"Poste de Police": { lat: 4.0498131, lon: 9.6908954 },
"Poste de Police - deuxième site": { lat: 4.0432246, lon: 9.7031118 },
"Salle d'Audience de Justice": { lat: 4.1777365, lon: 9.6562921 },
"Commissariat de Securité publique": { lat: 4.1775517, lon: 9.6565621 },
"Commissariat Special": { lat: 4.1779991, lon: 9.6561932 },
"Brigade de Gendarmerie de Bwelelo": { lat: 4.1780946, lon: 9.6568827 },
"Ancien commissariat de police de Douala": { lat: 4.0422801, lon: 9.6855481 },
"Chefferie Yabona": { lat: 4.1934900, lon: 9.6980121 },
"Chefferie de NKENDE": { lat: 4.1995529, lon: 9.6048246 },
"Chefferie de Yamidjang": { lat: 4.1828464, lon: 9.7052971 },
"Chefferie de BONAMATEKE": { lat: 4.1780793, lon: 9.6705669 },
"Chefferie de Mbangue I": { lat: 4.1667161, lon: 9.7024250 },
"Chefferie de Mbangue II": { lat: 4.1645162, lon: 9.7024344 },
"Chefferie de Ngodi": { lat: 4.1668777, lon: 9.6522179 },
"Ancienne Chefferie de Bwassalo": { lat: 4.1617711, lon: 9.6185213 },
"Chefferie de Bomono Gare": { lat: 4.1644371, lon: 9.6036210 },
"Chefferie de Bwanjumba": { lat: 4.1745331, lon: 9.6458663 },
"Chefferie de Bossedi 2": { lat: 4.1975311, lon: 9.6785249 },
        "Chefferie de Japoma": { lat: 4.0376962, lon: 9.8225886 },
        "Chefferie de Njouki": { lat: 4.1455629, lon: 9.6199302 }, // OSM way/368949820
        "Chefferie Dikolo": { lat: 4.1385115, lon: 9.5934730 }, // OSM way/363306338
        "Chefferie du wouri": { lat: 4.0720560, lon: 9.6635262 }, // OSM node/4444144981
        "Chefferie Jombe de Bomono ba Mbengue 1": { lat: 4.1319394, lon: 9.5899164 }, // OSM way/363186913
        "Chefferie Ndoghem": { lat: 4.0511556, lon: 9.7385348 }, // OSM node/4416224634
        "Chefferie Ngwelle": { lat: 4.0822694, lon: 9.6483808 }, // OSM node/4468113304
        "Chefferie Nkone": { lat: 4.1380946, lon: 9.5910459 }, // OSM way/363362440
        "Chefferie Traditionnelle Nyalla": { lat: 4.0343532, lon: 9.7735053 }, // OSM node/4414657926
        "Chefferie Yapaki": { lat: 4.1273509, lon: 9.5875835 }, // OSM way/364194158
        "CNPS": { lat: 4.0404369, lon: 9.6893808 }, // OSM way/299550147
        "CNPS Direction Littoral Sud-Ouest": { lat: 4.0393909, lon: 9.6857098 }, // OSM way/299539732
        "Consulat d'Espagne": { lat: 4.0367971, lon: 9.6868191 }, // OSM way/299539756
        "Consulat du Canada": { lat: 4.0295524, lon: 9.6866203 }, // OSM way/299551044
        "Consulat du Congo": { lat: 4.0224000, lon: 9.6996200 }, // OSM relation/3983303
        "Consulat général de France": { lat: 4.0367745, lon: 9.6826730 }, // OSM node/6698694299
        "Consulat Honoraire de Russie": { lat: 4.0511507, lon: 9.6959855 }, // OSM node/2608216904
        "Consulate of Mali": { lat: 4.0198513, lon: 9.7064786 }, // OSM node/4997443321
        "Council": { lat: 4.0907087, lon: 9.6500009 }, // OSM way/298368805
        "Etat Civil": { lat: 4.0781185, lon: 9.7493465 }, // OSM way/300207797
        "Fanhi": { lat: 4.0670001, lon: 9.7442542 }, // OSM node/6127559185
        "Finauges Consulting": { lat: 4.0596247, lon: 9.7253152 }, // OSM node/4419001710
        "GICAM": { lat: 4.0345795, lon: 9.6869854 }, // OSM way/299551890
        "Information Department for Customs": { lat: 4.0389409, lon: 9.6840839 }, // OSM node/5472663721
        "Kenny Ship Ministry": { lat: 4.1123641, lon: 9.5979398 }, // OSM way/368973468
        "Kribi Power Developpement Company": { lat: 4.0259784, lon: 9.6919116 }, // OSM way/299538881
        "MAETUR": { lat: 4.0857631, lon: 9.7351617 }, // OSM node/6121624085
        "Mairie de Douala 1er": { lat: 4.0495368, lon: 9.6909299 }, // OSM node/7038714186
        "Mairie de Douala 5": { lat: 4.0894513, lon: 9.7407448 }, // OSM way/456116146
        "mairie douala 5 eme": { lat: 4.0929968, lon: 9.7363089 }, // OSM node/9641661011
        "MINASS MINPROFF": { lat: 4.0440548, lon: 9.6859912 }, // OSM way/299546523
        "MINCOM": { lat: 4.0390952, lon: 9.6842566 }, // OSM way/299538698
        "MINDAF": { lat: 4.0452058, lon: 9.6864453 }, // OSM way/299539765
        "MINFOF": { lat: 4.0385385, lon: 9.6868895 }, // OSM way/299549981
        "Ministere de L'autel familial de Priere Mambanda": { lat: 4.0721438, lon: 9.6671585 },
        "MINISTÈRE DE L'ÉDUCATION DE BASE": { lat: 4.0363630, lon: 9.6835102 }, // OSM node/9215438419
        "Ministere de la Jeunesse et de L'education civique": { lat: 4.0529050, lon: 9.7195044 }, // OSM node/4419001722
        "MINJEUNE": { lat: 4.0390166, lon: 9.6831926 }, // OSM way/299547574
        "MINTSS": { lat: 4.0403650, lon: 9.6890162 }, // OSM way/299551466
        "MTN Cameroon Head Office": { lat: 4.0559775, lon: 9.7001986 }, // OSM node/4402139889
        "nexttel office": { lat: 4.0487071, lon: 9.7005466 }, // OSM node/5084113621
        "Nigeria Consulate": { lat: 4.0420608, lon: 9.6895670 }, // OSM node/4143048991
        "Nigerian Consulate": { lat: 4.0559077, lon: 9.6986300 }, // OSM node/2519779262
        "perception de douala 5eme": { lat: 4.0971377, lon: 9.7410850 }, // OSM node/4333725631
        "RDPC": { lat: 4.0797575, lon: 9.6661455 }, // OSM way/299452667
        "Recette municipale Douala 3ème": { lat: 4.0383739, lon: 9.7565154 }, // OSM node/4627914391
        "Services du Gouverneur": { lat: 4.0402993, lon: 9.6852075 }, // OSM way/299551374
        "Sous Préfecture Douala IV": { lat: 4.0708259, lon: 9.6857694 }, // OSM way/299544599
        "Trésorerie": { lat: 4.0443827, lon: 9.6866812 }, // OSM way/299539766
        "Voirie Municipale Douala": { lat: 4.0354060, lon: 9.6884607 }, // OSM node/7038513385
// --- EAU ET ASSAINISSEMENT (3 lieux) ---
        "Cristal Water": { lat: 4.1028069, lon: 9.5723845 }, // OSM way/369149187
        "Mamiwater": { lat: 3.7719452, lon: 9.7236724 },
        "Traitement des eaux": { lat: 4.1449833, lon: 9.5557957 }, // OSM way/363171570
// --- ZONES INDUSTRIELLES, USINES ET ATELIERS (186 lieux) ---
        "1.832": { lat: 4.0795986, lon: 9.7228406 }, // OSM way/454553637
        "4ème Rue": { lat: 4.0693945, lon: 9.6851557 }, // OSM way/605873333
        "Africa Trucks": { lat: 4.0340901, lon: 9.7403531 }, // OSM way/410215668
        "African Union Base": { lat: 4.0219772, lon: 9.7139613 }, // OSM way/1188136799
        "Africatrucks": { lat: 4.0334921, lon: 9.7336145 }, // OSM way/410217034
        "Afrique Construction Sarl": { lat: 4.0472133, lon: 9.7212543 },
        "AGFISA": { lat: 4.1385786, lon: 9.5730722 }, // OSM way/369350441
        "Air France": { lat: 4.0413451, lon: 9.6888197 },
        "Alpicam": { lat: 4.0663628, lon: 9.6524376 }, // OSM way/450559599
        "Alpicam - Grumcam": { lat: 4.066385, lon: 9.6523878 },
        "Apilcam": { lat: 4.0671691, lon: 9.6540506 }, // OSM way/298368791
        "Asea Brown Boveri": { lat: 4.0384931, lon: 9.7409412 }, // OSM way/301250100
        "Asquini Encorda": { lat: 4.0338234, lon: 9.7365638 }, // OSM way/410217035
        "Astral": { lat: 4.0650841, lon: 9.6833126 }, // OSM way/299546908
        "Atelier Polyvalent": { lat: 4.0662035, lon: 9.6886250 }, // OSM way/299550362
        "ATS Truck Solution": { lat: 4.0567140, lon: 9.6960273 }, // OSM way/410262604
        "Axe Centrale Douala-Edea": { lat: 4.0118752, lon: 9.7323822 }, // OSM way/460393275
        "Azur": { lat: 4.0641460, lon: 9.6849839 }, // OSM way/409990725
        "Bansoua Grand ouest Express": { lat: 4.0085772, lon: 9.7488854 },
        "Batoula": { lat: 4.1028456, lon: 9.6231713 }, // OSM way/409954391
        "Belgocam": { lat: 4.0947681, lon: 9.6404532 }, // OSM way/456108802
        "Blessing": { lat: 3.9968505, lon: 9.8275824 }, // OSM node/4163605093
        "Bocom Direction Générale": { lat: 4.0493380, lon: 9.7012923 }, // OSM way/410237698
        "Bocom Mambanda": { lat: 4.0710980, lon: 9.6669647 }, // OSM way/299465027
        "bocom Missoké": { lat: 4.0648740, lon: 9.7424371 }, // OSM node/5079686621
        "Brasserie Guinness": { lat: 4.0486476, lon: 9.7428145 }, // OSM way/454535985
        "CAFCO SARL": { lat: 4.0924913, lon: 9.6214353 }, // OSM way/364139619
        "CAMACO": { lat: 4.1127040, lon: 9.5941471 }, // OSM way/369132546
        "Camco Equipement": { lat: 4.0948620, lon: 9.6401360 }, // OSM way/409961819
        "Cameix": { lat: 4.0356928, lon: 9.7299113 }, // OSM way/410218695
        "Camerounaise Des Eaux": { lat: 4.1503380, lon: 9.5553993 }, // OSM way/369135959
        "Camlait": { lat: 4.0507404, lon: 9.7482271 }, // OSM way/300194341
        "camoco service": { lat: 4.1120015, lon: 9.5980386 }, // OSM way/369091953
        "Carrière de sable": { lat: 4.1101356, lon: 9.6018718 }, // OSM way/369132548
        "CEB": { lat: 4.0284740, lon: 9.7476667 }, // OSM way/301274276
        "CEIBA": { lat: 4.0481642, lon: 9.6965279 },
        "Centrale thermique de Logbaba": { lat: 4.0358770, lon: 9.7613273 }, // OSM way/840726196
        "Centrale thermique de Logbaba II": { lat: 4.0348973, lon: 9.7627856 }, // OSM way/840726197
        "Cerima": { lat: 4.0519369, lon: 9.6950847 }, // OSM way/299538560
        "Charlise Distrans Sarl": { lat: 4.1094606, lon: 9.5757639 }, // OSM way/369091951
        "CHIMICAM": { lat: 4.1332119, lon: 9.5787521 }, // OSM way/369135216
        "Cimencam": { lat: 4.0687325, lon: 9.6885410 }, // OSM way/409998033
        "CMTS": { lat: 4.0727685, lon: 9.6695933 }, // OSM way/409986005
        "Codilait S.A.": { lat: 4.0314565, lon: 9.7681806 }, // OSM way/300394564
        "Colgate Palmolive": { lat: 4.0558526, lon: 9.7005255 }, // OSM way/410264047
        "Cometal": { lat: 4.0684778, lon: 9.6873057 }, // OSM way/409996370
        "Complexe Industriel du Littoral": { lat: 4.0705098, lon: 9.6673632 }, // OSM way/409986838
        "Continu Sprint": { lat: 4.0434670, lon: 9.6992594 }, // OSM way/410232052
        "CPI(CCIMA)": { lat: 4.1033131, lon: 9.6271786 }, // OSM way/298322623
        "Dibamba": { lat: 4.0472978, lon: 9.8314189 }, // OSM node/3778809015
        "Douala Bessengué": { lat: 4.0535804, lon: 9.7111434 }, // OSM node/3779375469
        "Douala-Bafoussam": { lat: 4.1189649, lon: 9.5864992 }, // OSM way/59068532
        "Échangeur de Békoko": { lat: 4.1183931, lon: 9.5868660 }, // OSM node/1111607992
        "ECOGREEN": { lat: 4.0669080, lon: 9.6704682 }, // OSM way/1173995070
        "EDDJO Multiservice": { lat: 4.1057261, lon: 9.5732937 }, // OSM way/369132550
        "ENEM": { lat: 4.0966150, lon: 9.6375583 }, // OSM way/409957873
        "Fabricalum": { lat: 4.0092794, lon: 9.8733680 }, // OSM node/12737635815
        "Fabrique de Carreaux": { lat: 4.0894343, lon: 9.5882978 }, // OSM way/366303934
        "Fabrique de parpaings et autres": { lat: 4.1162093, lon: 9.5902024 }, // OSM way/364113990
        "Fabrique de pavés": { lat: 4.1054990, lon: 9.6203281 }, // OSM way/409835473
        "Fabrique parpaing": { lat: 4.1162628, lon: 9.5892225 }, // OSM way/369091952
        "Fimex International": { lat: 4.0939304, lon: 9.6443262 }, // OSM way/409971264
        "Fin goudron Mbangue": { lat: 4.1003722, lon: 9.7506716 }, // OSM node/4198316091
        "Finex": { lat: 4.0441316, lon: 9.7024718 },
        "fonctaine": { lat: 4.0980184, lon: 9.7721598 }, // OSM way/441137897
        "Fortune Industrie": { lat: 4.0974017, lon: 9.6365562 }, // OSM way/300760837
        "G.M.C": { lat: 4.0894710, lon: 9.5876437 }, // OSM way/366303936
        "Garanti Express": { lat: 4.0434225, lon: 9.7061738 }, // OSM node/4563751090
        "GÉNÉRAL EXPRESS": { lat: 4.0706674, lon: 9.7261552 },
        "Home-Ateliers": { lat: 4.0363276, lon: 9.6946299 }, // OSM node/3074852639
        "Hydrac S.A.": { lat: 4.0293245, lon: 9.7225329 }, // OSM way/410218696
        "Hysacam": { lat: 4.0377449, lon: 9.7416752 }, // OSM way/410215672
        "IBC": { lat: 4.0662536, lon: 9.6881197 }, // OSM way/409992789
        "Imprimerie Graphic SARL": { lat: 4.0479624, lon: 9.7004344 }, // OSM way/410237700
        "Imprimerie Indigo": { lat: 4.0439784, lon: 9.6964937 }, // OSM way/410232054
        "ISAS (Industrial Solutions & Automation Services)": { lat: 4.0727156, lon: 9.6744726 },
        "Javina": { lat: 4.0995808, lon: 9.6339974 }, // OSM way/298325040
        "Jc Lobe": { lat: 4.1092743, lon: 9.6014007 }, // OSM way/369132552
        "L'atelier": { lat: 4.0174839, lon: 9.7058627 }, // OSM node/8379103326
        "Lana Bio Cosmetics": { lat: 4.0981917, lon: 9.6386400 }, // OSM way/409954393
        "Libois Meuble Service": { lat: 4.0440529, lon: 9.6969880 }, // OSM way/410232055
        "Logbaba": { lat: 4.0349921, lon: 9.761351 },
        "Louis Dreyfus commodites": { lat: 4.0684462, lon: 9.6839179 }, // OSM way/522132102
        "Louis Dreyfus Commodities": { lat: 4.0638734, lon: 9.6868262 }, // OSM way/409992790
        "Loxea": { lat: 4.0671010, lon: 9.6840626 }, // OSM way/409991832
        "Mayor": { lat: 4.1001502, lon: 9.6326163 }, // OSM way/300760395
        "Mecanik SARL": { lat: 4.0621408, lon: 9.7009649 }, // OSM way/410257556
        "Menuiserie de confiance": { lat: 4.1079589, lon: 9.6146196 }, // OSM way/409834686
        "MINEFOP": { lat: 4.0376041, lon: 9.6870032 }, // OSM way/299546718
        "MRS Cité des Palmiers": { lat: 4.0520822, lon: 9.7615501 }, // OSM way/300364785
        "MRS Manga Bell": { lat: 4.0363260, lon: 9.6957457 }, // OSM way/410223405
        "MRS Ndokoti": { lat: 4.0445078, lon: 9.7482123 }, // OSM way/301594369
        "MRS Nkololoun": { lat: 4.0367564, lon: 9.7138892 }, // OSM way/301594370
        "Multiprint": { lat: 4.1129592, lon: 9.5927853 }, // OSM way/369132559
        "Nestlé": { lat: 4.1049190, lon: 9.6096622 }, // OSM way/409833236
        "Nittocol": { lat: 4.1060742, lon: 9.6145828 }, // OSM way/409834687
        "Nosuca": { lat: 4.1018857, lon: 9.6268795 }, // OSM way/300767917
        "OK Plast Cam": { lat: 4.0653780, lon: 9.6852170 }, // OSM way/409990734
        "OLAMCAM": { lat: 4.1345433, lon: 9.5749224 }, // OSM way/369350449
        "PALMRAPH": { lat: 4.1315275, lon: 9.5802173 }, // OSM way/369350452
        "PAMRAF": { lat: 4.1370950, lon: 9.5773323 }, // OSM way/363177501
        "Panzani": { lat: 4.0382933, lon: 9.7332923 }, // OSM way/299930338
        "Passerelle": { lat: 4.0393769, lon: 9.7468929 }, // OSM way/350599755
        "Pont Ferroviaire du Wouri": { lat: 4.0715182, lon: 9.6931669 }, // OSM way/553080656
        "PPSM": { lat: 4.0298696, lon: 9.7229140 }, // OSM way/410218697
        "Premier Pont du Wouri": { lat: 4.0719102, lon: 9.6931046 }, // OSM way/605873338
        "Presidential Pavillion": { lat: 4.0119544, lon: 9.7188080 }, // OSM way/1188126405
        "Primo": { lat: 4.0570386, lon: 9.6964157 }, // OSM way/410262606
        "Producam S.A.": { lat: 4.1108920, lon: 9.5961990 }, // OSM way/369132570
        "Production d'Huile de Palmiste": { lat: 4.0942016, lon: 9.5842268 }, // OSM way/369148782
        "Quai de la Marine(N°1.031)": { lat: 4.0477680, lon: 9.6890491 }, // OSM way/456668684
        "Queen Fish Cameroon S.A.": { lat: 4.0634914, lon: 9.7017184 }, // OSM way/410257563
        "Rond point": { lat: 4.0664738, lon: 9.7091928 }, // OSM node/732145911
        "Rond-Point Maetur": { lat: 4.0855427, lon: 9.7341384 }, // OSM way/228388133
        "Ruellle": { lat: 4.0601544, lon: 9.7188462 }, // OSM way/1241128109
        "RwandAir": { lat: 4.0432284, lon: 9.6887001 },
        "SAFCA": { lat: 4.1038644, lon: 9.6093331 }, // OSM way/409833440
        "SAGRI": { lat: 4.1324974, lon: 9.5800714 }, // OSM way/369135222
        "SAGRI (SOACAM agro industrie)": { lat: 4.1300173, lon: 9.5807123 }, // OSM way/369350454
        "Saves SARL": { lat: 4.0980052, lon: 9.6517565 }, // OSM way/298368078
        "SIC CACAO": { lat: 4.0569862, lon: 9.7296056 },
        "SICA": { lat: 4.1280753, lon: 9.5823829 }, // OSM way/369132562
        "Siencam SARL": { lat: 4.0306702, lon: 9.7536671 }, // OSM way/410018346
        "Sincatex S.A.": { lat: 4.0389105, lon: 9.7487033 }, // OSM way/410049781
        "SITRAB CAM": { lat: 4.1319785, lon: 9.5938372 }, // OSM way/409825071
        "SITRABCAM": { lat: 4.1322646, lon: 9.5928136 }, // OSM way/369125451
        "Sitrasel": { lat: 4.0930159, lon: 9.5935471 }, // OSM way/369132564
        "Socadis": { lat: 4.1023548, lon: 9.6255965 }, // OSM way/448339754
        "Socamat S.A.": { lat: 4.0616896, lon: 9.7009174 }, // OSM way/410257566
        "Socamit": { lat: 4.0295123, lon: 9.7903108 }, // OSM node/4447581361
        "Société AMD Sarl": { lat: 4.1124703, lon: 9.5930910 }, // OSM way/369132568
        "Societé Bati Express": { lat: 4.1285961, lon: 9.5808438 }, // OSM way/363191869
        "Société Camerounaise de Raffinage": { lat: 4.1001156, lon: 9.6311249 }, // OSM way/448341815
        "Société de Développement et d'Exploitation des Productions Animales": { lat: 4.1115018, lon: 9.6453279 }, // OSM way/301576557
        "SOGEA-SATOM": { lat: 4.1116017, lon: 9.6011412 }, // OSM way/369132565
        "SOPROICAM": { lat: 4.1518139, lon: 9.5620587 }, // OSM way/369135961
        "Soticam": { lat: 4.0679834, lon: 9.6854141 }, // OSM way/409995947
        "SOTRADI SA": { lat: 4.1262845, lon: 9.5849833 }, // OSM way/369132566
        "Source du Pays": { lat: 4.0671756, lon: 9.6868405 }, // OSM way/299551815
        "Starmedium": { lat: 4.1033864, lon: 9.6268545 }, // OSM way/298329016
        "STATION BLESSING YAPAKI": { lat: 4.1279586, lon: 9.5889155 }, // OSM way/369119639
        "Station Neptune": { lat: 4.0969057, lon: 9.7534095 }, // OSM node/4198317990
        "Stihl CAMCI": { lat: 4.0574979, lon: 9.7012635 }, // OSM way/410261527
        "Sumoca": { lat: 4.0380022, lon: 9.7407513 }, // OSM way/300095088
        "TOTAL Beedi": { lat: 4.0611157, lon: 9.7653680 }, // OSM node/9152250617
        "TOTAL Besseke": { lat: 4.0477520, lon: 9.6899852 }, // OSM node/4356068292
        "TOTAL Bessengué": { lat: 4.0568302, lon: 9.7088375 }, // OSM node/3056587789
        "TOTAL Bojongo": { lat: 4.0994153, lon: 9.6363047 }, // OSM node/9152372518
        "TOTAL Bonalembé": { lat: 4.0434796, lon: 9.7107351 }, // OSM node/3056587784
        "TOTAL Bonamoudourou": { lat: 4.0595749, lon: 9.7114202 }, // OSM node/9152190717
        "TOTAL Bonamoussadi 1": { lat: 4.0864022, lon: 9.7345574 }, // OSM node/2993795424
        "TOTAL Bonamoussadi 2": { lat: 4.0842621, lon: 9.7325975 }, // OSM node/4394643454
        "TOTAL Bonateki 2": { lat: 4.0705969, lon: 9.7141088 }, // OSM node/4393873414
        "TOTAL Cité des Palmiers": { lat: 4.0480436, lon: 9.7615970 }, // OSM node/4413468289
        "TOTAL Cité SIC": { lat: 4.0475914, lon: 9.7282210 }, // OSM node/9152236818
        "Total Energies": { lat: 4.0035305, lon: 9.8531582 }, // OSM node/4163644189
        "Total Indépendance": { lat: 4.0277051, lon: 9.7064829 }, // OSM way/299611429
        "TOTAL Independence": { lat: 4.0276968, lon: 9.7064831 }, // OSM node/9151967617
        "TOTAL Jomat": { lat: 4.0427373, lon: 9.7065176 }, // OSM node/3056587783
        "TOTAL Kassalafam": { lat: 4.0364567, lon: 9.7114226 }, // OSM node/9152109117
        "Total Koch": { lat: 4.0535750, lon: 9.7044520 }, // OSM way/301594386
        "TOTAL Laquintinie": { lat: 4.0494728, lon: 9.7042089 }, // OSM node/3056587786
        "TOTAL Logbaba": { lat: 4.0372883, lon: 9.7608426 }, // OSM node/4414657919
        "TOTAL MAGZI Dla": { lat: 4.0389107, lon: 9.7415026 }, // OSM node/9152236817
        "TOTAL Manga Bell": { lat: 4.0366100, lon: 9.7013101 }, // OSM node/3056587781
        "TOTAL Mbanga Bakoko": { lat: 4.0175835, lon: 9.7962153 }, // OSM node/9151331617
        "Total Ndokoti": { lat: 4.0412483, lon: 9.7455508 }, // OSM node/4414699604
        "TOTAL Neuilly 2": { lat: 4.0279807, lon: 9.6886937 }, // OSM node/9152033717
        "TOTAL Ngodi": { lat: 4.0430855, lon: 9.7099050 }, // OSM node/9152077517
        "TOTAL Njo Njo": { lat: 4.0359295, lon: 9.6947405 }, // OSM node/9152033817
        "Total Njoh Njoh": { lat: 4.0359349, lon: 9.6947418 }, // OSM way/301594392
        "Total Palmiers": { lat: 4.0480597, lon: 9.7616696 }, // OSM way/301594383
        "Total PK12": { lat: 4.0646273, lon: 9.7875077 }, // OSM way/410018980
        "TOTAL Président": { lat: 4.0456781, lon: 9.6987054 }, // OSM node/9152077518
        "TOTAL Réunification": { lat: 4.0543558, lon: 9.7150694 }, // OSM node/9152157617
        "TOTAL Wouri 1": { lat: 4.0637430, lon: 9.7068610 }, // OSM node/9152162218
        "TOTAL Wouri 2": { lat: 4.0634722, lon: 9.7064056 }, // OSM node/4355986395
        "TPM S.A": { lat: 4.0598887, lon: 9.7840323 }, // OSM way/59069052
        "Tractafric Motors": { lat: 4.0543007, lon: 9.6963632 }, // OSM way/410239594
        "Tradex Ndokoti": { lat: 4.0441370, lon: 9.7431688 }, // OSM way/410212772
        "Tropik Industries": { lat: 4.0941742, lon: 9.6411323 },
        "Usine Cicam": { lat: 4.0459747, lon: 9.7471893 }, // OSM way/454535982
        "Usine SIC-CACAO": { lat: 4.0563400, lon: 9.7294125 }, // OSM way/299875500
        "Vision Energy": { lat: 4.0862899, lon: 9.7952900 }, // OSM node/12753139389
        "Zone Industrielle": { lat: 4.0660357, lon: 9.6802890 }, // OSM way/229913020
        "Zone Industrielle de Bassa": { lat: 4.0310907, lon: 9.7491066 }, // OSM way/936327614
// --- RIVIÈRES ET PLANS D’EAU MAJEURS (28 lieux) ---
        "Baie Modéaka": { lat: 3.9963999, lon: 9.5502331 }, // OSM node/3530862818
        "Bano Palace": { lat: 4.0528405, lon: 9.7035664 },
        "Black Note": { lat: 4.0492947, lon: 9.6951893 }, // OSM node/4523351568
        "Bombay Masala": { lat: 4.0276804, lon: 9.6991812 },
        "Bwang Beach": { lat: 3.9492589, lon: 9.8241041 },
        "Chicago Palace": { lat: 4.0283869, lon: 9.7359460 }, // OSM way/299940481
        "Crique Olga": { lat: 3.9708534, lon: 9.6599959 }, // OSM way/1024263923
        "Disney Palace": { lat: 4.0780212, lon: 9.7322607 }, // OSM node/4397256995
        "Djeuga palace": { lat: 4.0421145, lon: 9.6911000 }, // OSM node/6612162985
        "Foprolux Palace": { lat: 4.0791123, lon: 9.7534877 }, // OSM node/13760185442
        "Juice Place Mboppi": { lat: 4.0457852, lon: 9.7148775 },
        "Laguna Palace": { lat: 4.0943341, lon: 9.6513932 }, // OSM way/455142070
        "NkolMbong PK21 Place HM": { lat: 4.1039444, lon: 9.8405498 }, // OSM node/14357994901
        "Number One Creek": { lat: 3.8504517, lon: 9.6466578 },
        "Number Two Creek": { lat: 3.8342709, lon: 9.6565471 },
        "Palace": { lat: 4.0482285, lon: 9.7008162 }, // OSM way/299613460
        "Place de Dakar": { lat: 4.0605919, lon: 9.7032512 }, // OSM way/59262516
        "Place de l'Indépendance": { lat: 4.0366875, lon: 9.7059381 }, // OSM way/454491426
        "Place des Lions Indomptables": { lat: 4.0504830, lon: 9.7023177 }, // OSM way/59262512
        "Place du Défilé": { lat: 4.0274647, lon: 9.6868822 }, // OSM node/3048151565
        "Place du Gouvernement": { lat: 4.0429513, lon: 9.6864535 }, // OSM way/105740057
        "Place du Président Ahmadou Ahidjo": { lat: 4.0429435, lon: 9.7029159 }, // OSM node/3048151566
        "Prestige london beach": { lat: 4.0901321, lon: 9.6542822 }, // OSM way/298369241
        "Rivière Antoine": { lat: 3.7518615, lon: 9.7460057 }, // OSM way/820184420
        "Rivière des chargeurs": { lat: 3.7454904, lon: 9.7310641 }, // OSM way/907540615
        "Royal Palace": { lat: 4.0796550, lon: 9.6708302 }, // OSM way/299453602
        "Serena Palace": { lat: 4.0423493, lon: 9.6955611 }, // OSM way/299546498
        "Wouri": { lat: 4.0691400, lon: 9.6550637 }, // OSM way/1162839797
// --- HÔTELS ET HÉBERGEMENT (118 lieux) ---
        "Adamaoua Hotel": { lat: 4.0422720, lon: 9.6983610 }, // OSM way/299613530
        "Akena City Hotel": { lat: 4.0503831, lon: 9.7016774 }, // OSM way/456201212
        "Auberge Welcome": { lat: 4.0533012, lon: 9.7673046 }, // OSM node/1885503049
        "Authentica Hotel": { lat: 4.1056619, lon: 9.6195103 }, // OSM way/363336781
        "Beauséjour Mirabel": { lat: 4.0507699, lon: 9.6933375 }, // OSM relation/3982268
        "Best Western Plus": { lat: 4.0191495, lon: 9.7196266 },
        "Canovas Prestige": { lat: 4.0500812, lon: 9.7334576 }, // OSM way/299931558
        "Capitol Hôtel": { lat: 4.0603615, lon: 9.7233429 }, // OSM way/299770492
        "Casyan Hotel": { lat: 4.0910952, lon: 9.6578457 }, // OSM way/455148247
        "Cela hôtel": { lat: 4.0686332, lon: 9.7266054 }, // OSM node/6459051285
        "Denver Plaza": { lat: 4.0882925, lon: 9.7359035 }, // OSM way/299930064
        "DK Hotel": { lat: 4.0760451, lon: 9.6732349 }, // OSM node/4749623121
        "Dream Palace Hotel": { lat: 4.0533178, lon: 9.7366704 }, // OSM node/4419001730
        "Emilia Hôtel": { lat: 4.0110781, lon: 9.7321906 }, // OSM way/449437626
        "Eva Hotel pk8": { lat: 4.0465529, lon: 9.7546586 }, // OSM way/300257330
        "Fali Concorde Hôtel": { lat: 4.0785916, lon: 9.7935417 }, // OSM node/12118856202
        "Faya Hotel": { lat: 4.0427526, lon: 9.7024621 },
        "Gasland Hotel": { lat: 4.0828263, lon: 9.7742802 }, // OSM node/4389097686
        "Hila hôtel": { lat: 4.0437368, lon: 9.7078657 }, // OSM node/6534453787
        "Hotel Amities": { lat: 4.0680427, lon: 9.7252198 }, // OSM node/6300268085
        "Hotel Augusta": { lat: 4.0920673, lon: 9.6414693 }, // OSM way/409970611
        "Hôtel Barcelone": { lat: 4.0325328, lon: 9.7252478 }, // OSM node/5994652585
        "Hôtel Beau Rivage": { lat: 4.0410161, lon: 9.6895775 }, // OSM way/299551904
        "hotel belavie": { lat: 4.0483319, lon: 9.7196686 }, // OSM way/299769363
        "Hotel Bijoux": { lat: 4.0919808, lon: 9.7462234 }, // OSM node/4333925426
        "Hôtel Bonambappe": { lat: 4.0757927, lon: 9.6735841 }, // OSM node/7713479687
        "Hotel Campagne": { lat: 4.0833874, lon: 9.7501454 }, // OSM way/300206611
        "Hôtel Carington": { lat: 4.0277264, lon: 9.7354331 }, // OSM way/299931574
        "Hotel Clichy Atlantic": { lat: 4.0833020, lon: 9.7460714 }, // OSM way/410037014
        "Hôtel de France": { lat: 4.0847831, lon: 9.7436567 }, // OSM way/300096909
        "Hotel Déborah": { lat: 4.0694245, lon: 9.7200881 }, // OSM node/8148288220
        "Hôtel DORIS": { lat: 4.0456245, lon: 9.6995998 }, // OSM node/6633202285
        "Hotel du Plateau": { lat: 4.0349287, lon: 9.7351067 }, // OSM way/454412798
        "Hôtel du Rail": { lat: 4.0949233, lon: 9.6457491 }, // OSM way/456102680
        "Hotel Ellisam": { lat: 4.0424590, lon: 9.7148303 }, // OSM node/13760089520
        "Hotel Joanes": { lat: 4.0821231, lon: 9.7297342 }, // OSM node/4394643451
        "Hotel Jonavi": { lat: 4.0423023, lon: 9.7153800 }, // OSM node/13760089521
        "Hôtel Kampa": { lat: 4.0095693, lon: 9.7321661 }, // OSM way/299875491
        "Hotel KDV": { lat: 4.0795369, lon: 9.6669137 }, // OSM way/299453581
        "Hôtel Krystal Palace": { lat: 4.0571427, lon: 9.6994240 }, // OSM node/9151105517
        "Hôtel la Cachette": { lat: 4.0810300, lon: 9.7847812 }, // OSM node/5922372585
        "Hotel La Côte": { lat: 4.0458302, lon: 9.7090328 }, // OSM way/299694954
        "Hôtel La Falaise Bonapriso": { lat: 4.0281564, lon: 9.6985767 }, // OSM node/9151148017
        "Hotel Le Bien": { lat: 4.0962157, lon: 9.6384636 }, // OSM way/409961541
        "Hôtel le Boa": { lat: 4.0854881, lon: 9.7235339 }, // OSM node/4394643443
        "Hôtel le Ghope": { lat: 4.0997891, lon: 9.7382803 }, // OSM node/4332399881
        "Hotel le Ndé": { lat: 4.0587442, lon: 9.7008563 }, // OSM way/299607096
        "Hôtel le Select": { lat: 4.0563862, lon: 9.7358761 }, // OSM node/6685468787
        "Hotel Le Sentier": { lat: 4.0938557, lon: 9.6428530 }, // OSM way/298313881
        "Hôtel Le Temps": { lat: 4.0706245, lon: 9.7238797 }, // OSM way/299830131
        "Hôtel l’Oubangui": { lat: 4.0500847, lon: 9.6978535 }, // OSM node/7929530785
        "Hôtel Madiba": { lat: 4.0751700, lon: 9.7174802 }, // OSM way/299776513
        "Hotel Maillot": { lat: 4.0016747, lon: 9.7610480 }, // OSM node/4413468077
        "Hôtel MAJOR": { lat: 4.1261180, lon: 9.5886443 }, // OSM way/369083360
        "Hotel Man": { lat: 4.0498310, lon: 9.7019765 }, // OSM node/4535709013
        "Hôtel Manengole": { lat: 4.0227160, lon: 9.7361119 }, // OSM way/299931911
        "Hotel Maxim's de Paris": { lat: 4.0636475, lon: 9.7051074 }, // OSM way/299608863
        "Hotel Mbanya": { lat: 4.0834532, lon: 9.7276273 }, // OSM way/299833271
        "Hotel Nanfan's": { lat: 4.0921476, lon: 9.7466139 }, // OSM node/4333925427
        "Hotel Nanfang’s": { lat: 4.0910736, lon: 9.7467647 }, // OSM node/6695921885
        "Hotel Neupateng": { lat: 4.0249571, lon: 9.7346384 }, // OSM relation/3988595
        "Hotel Ngoute": { lat: 4.0942057, lon: 9.6462879 }, // OSM way/298313638
        "Hotel Pacific": { lat: 4.0633226, lon: 9.7055384 }, // OSM way/299614853
        "Hôtel Peninsula Plaza": { lat: 4.0841235, lon: 9.7352313 }, // OSM way/299931092
        "Hôtel Piano": { lat: 4.0575142, lon: 9.6990603 }, // OSM node/3074852640
        "hôtel président": { lat: 4.0564269, lon: 9.7653939 }, // OSM node/14129316401
        "Hotel Prince de Galles": { lat: 4.0544656, lon: 9.6953268 }, // OSM node/2608216926
        "Hotel Royal": { lat: 4.0796811, lon: 9.6708971 }, // OSM way/409980632
        "Hotel saint James": { lat: 4.0900583, lon: 9.7424927 }, // OSM node/6154795288
        "Hôtel Santa Barbara": { lat: 4.0837964, lon: 9.7399514 }, // OSM way/300025079
        "Hotel Sawa": { lat: 4.0340055, lon: 9.6836981 }, // OSM way/301118742
        "Hotel Sial": { lat: 4.0855813, lon: 9.7546176 }, // OSM way/300249395
        "Hotel Sky": { lat: 4.0199895, lon: 9.6991951 }, // OSM relation/3983271
        "Hotel Tchero": { lat: 4.0338066, lon: 9.6884022 }, // OSM node/4310405390
        "Hotel Yangs": { lat: 4.0985058, lon: 9.7359036 }, // OSM way/299931949
        "Hotels la Falaise": { lat: 4.0456072, lon: 9.6869587 }, // OSM node/6521004185
        "Ibis": { lat: 4.0392409, lon: 9.6875931 }, // OSM way/299539844
        "Jet Hôtel": { lat: 4.0102830, lon: 9.7327248 }, // OSM way/299937284
        "K Hotel": { lat: 4.0423691, lon: 9.6885172 },
        "kremlin hôtel": { lat: 4.0993901, lon: 9.7369844 }, // OSM node/4332399879
        "Le Château": { lat: 4.0344836, lon: 9.7252423 }, // OSM node/13913338971
        "Le Lido": { lat: 4.0485084, lon: 9.6930277 }, // OSM way/299550544
        "Le Mogapole": { lat: 4.1096354, lon: 9.6218835 }, // OSM way/363349393
        "Le Plessis Trévise": { lat: 4.0878233, lon: 9.7575089 }, // OSM node/9992410617
        "Lewat Hotel": { lat: 4.0575222, lon: 9.7089965 },
        "Liberté Hotel": { lat: 4.0742955, lon: 9.6780873 }, // OSM way/299539569
        "Lively Hotel": { lat: 4.0830794, lon: 9.7453102 }, // OSM node/3053355291
        "Mambanda City": { lat: 4.0711800, lon: 9.6656245 }, // OSM way/298440060
        "Manengouba": { lat: 4.0655441, lon: 9.7118549 }, // OSM node/7847553587
        "MELROSE PALACE MOTEL": { lat: 4.0494143, lon: 9.6975712 }, // OSM node/6074377486
        "Metro Motel Mambanda": { lat: 4.0686031, lon: 9.6555793 }, // OSM way/298380545
        "Miami Motel Bonaberi": { lat: 4.0987461, lon: 9.6529450 }, // OSM node/12009142778
        "Mondial Hôtel": { lat: 4.0162186, lon: 9.7275114 }, // OSM way/299823789
        "Motel": { lat: 4.1109418, lon: 9.6013051 }, // OSM way/369083363
        "Motel Kemat": { lat: 4.0363363, lon: 9.7254555 }, // OSM node/13326870621
        "Motel Lina Palace": { lat: 3.9974872, lon: 9.7667367 }, // OSM way/300398086
        "Motel Neupateng Plus": { lat: 4.0168150, lon: 9.7336456 }, // OSM way/409820628
        "Noubou Hôtel": { lat: 4.044552, lon: 9.7064791 },
        "ONOMO Hotel Douala": { lat: 4.0351821, lon: 9.6874276 },
        "Opium Paradise": { lat: 4.0428287, lon: 9.7137085 }, // OSM node/13760089515
        "Pente Hotel": { lat: 4.0951887, lon: 9.6527276 }, // OSM way/298378653
        "Planet Hotel": { lat: 4.0531526, lon: 9.6951374 }, // OSM node/2120512794
        "Procure - Centre d'accueil missionnaire": { lat: 4.0545945, lon: 9.6970137 }, // OSM node/10215220426
        "Pullmann Douala Rabingha": { lat: 4.0352920, lon: 9.6830092 }, // OSM way/299548310
        "Résidence La Falaise": { lat: 4.0470894, lon: 9.6935361 }, // OSM way/299551334
        "Residence La Reine": { lat: 4.0765937, lon: 9.7467524 }, // OSM node/4895885523
        "Résidence Maria Coretti": { lat: 4.0871545, lon: 9.7438247 }, // OSM node/4333925421
        "Royal Oaks residence": { lat: 4.0857876, lon: 9.7577820 }, // OSM node/4909359126
        "Ruccotel": { lat: 4.0475685, lon: 9.7692418 }, // OSM node/4413468300
        "Safana": { lat: 4.0159749, lon: 9.7276581 }, // OSM way/409822011
        "Saffana Hotel": { lat: 4.0160137, lon: 9.7271657 }, // OSM node/13326816592
        "Seamen's Mission": { lat: 4.0483533, lon: 9.6917120 }, // OSM way/213148935
        "Serena Hotel": { lat: 4.0851698, lon: 9.7244146 }, // OSM node/4394643447
        "Somatel": { lat: 4.0417846, lon: 9.6927692 },
        "Star Land Hotel": { lat: 4.0254408, lon: 9.6940725 }, // OSM way/410002563
        "Twin Motel Kansas City Ndogpassi 3": { lat: 3.9974597, lon: 9.7656522 }, // OSM node/4446073909
        "Vallée des Princes": { lat: 4.0551358, lon: 9.7076272 }, // OSM way/299705922
        "Vallée des Rois": { lat: 4.0860389, lon: 9.7620532 }, // OSM way/410036071
// --- RESTAURANTS ET RESTAURATION (93 lieux) ---
        "5 Fourchettes": { lat: 4.027549, lon: 9.7023198 },
        "A la Broche": { lat: 4.0238494, lon: 9.6988448 },
        "Alfarado": { lat: 4.0982699, lon: 9.6429708 }, // OSM way/298313487
        "BISTRO ET GRILLADE": { lat: 4.0447208, lon: 9.6869056 }, // OSM node/13512397686
        "Cafe- Resto": { lat: 4.0741605, lon: 9.6654613 }, // OSM node/4442370296
        "Chez Caly": { lat: 4.0192854, lon: 9.7049183 }, // OSM node/8397645318
        "chez Khadjidja": { lat: 4.0488696, lon: 9.6958072 },
        "Chez Marco": { lat: 4.0895808, lon: 9.7374257 }, // OSM node/12752640580
        "Cofee House": { lat: 4.0550238, lon: 9.6984002 }, // OSM way/455843688
        "Complexe la CHALICE": { lat: 4.0922171, lon: 9.5819050 }, // OSM way/363948214
        "Cyber Cafe Computer Age": { lat: 4.0711338, lon: 9.6662951 }, // OSM way/299464565
        "Cyber Cafe Koumba": { lat: 4.0710642, lon: 9.6696340 }, // OSM node/4444155062
        "Davina snack bar": { lat: 4.0882506, lon: 9.7467034 }, // OSM node/6695869385
        "Divine la Grace": { lat: 4.0853365, lon: 9.6667166 }, // OSM way/299455309
        "Dubai snack": { lat: 4.0862754, lon: 9.6654754 }, // OSM node/4449200635
        "Eden Food": { lat: 4.0484549, lon: 9.6997091 }, // OSM node/11262837307
        "Friend Foods": { lat: 4.0929306, lon: 9.7413185 }, // OSM node/8554803217
        "GMAIA Restaurant": { lat: 4.0824962, lon: 9.6681016 }, // OSM node/8520165117
        "Greed&Garden": { lat: 4.0044516, lon: 9.8102706 }, // OSM node/8397798817
        "Holywood Bar restaurant Garage": { lat: 4.0712001, lon: 9.6729524 }, // OSM node/4444155070
        "Internet Cafe": { lat: 4.0872850, lon: 9.6649933 }, // OSM node/4449200636
        "JC Rôtisserie": { lat: 4.0920469, lon: 9.7412342 }, // OSM way/300094637
        "JOMIDI": { lat: 4.0562393, lon: 9.7474133 }, // OSM node/6634413285
        "K-Fast": { lat: 4.0708938, lon: 9.6837212 }, // OSM node/7713307003
        "Kadji ok food": { lat: 4.1130801, lon: 9.5970966 }, // OSM way/369132554
        "KMC": { lat: 4.0667474, lon: 9.7093244 }, // OSM node/8554051017
        "L'Ovalie": { lat: 4.0289983, lon: 9.6971406 },
        "La Baleine": { lat: 4.0490276, lon: 9.6965420 }, // OSM node/4543647558
        "La Baleine Bleue": { lat: 4.0247918, lon: 9.6678595 }, // OSM node/8400693117
        "La Bodega": { lat: 4.0899545, lon: 9.7389075 }, // OSM node/12753155344
        "La Congolaise": { lat: 4.0197555, lon: 9.7015018 }, // OSM node/8390354817
        "La cour Suprême": { lat: 4.0771775, lon: 9.7506213 }, // OSM node/3675332249
        "La Fourchette d'Or": { lat: 3.9997424, lon: 9.8029447 }, // OSM node/12737643192
        "La Ruche": { lat: 4.0443249, lon: 9.6870178 }, // OSM node/10773230206
        "Le Bistrot": { lat: 4.0504309, lon: 9.6955068 }, // OSM node/4523351561
        "Le Fouquet": { lat: 4.0529966, lon: 9.6979441 },
        "Le Golf Snack Bar": { lat: 4.0476104, lon: 9.7686441 }, // OSM node/4413468298
        "Le Grilladin": { lat: 4.0211161, lon: 9.7009871 },
        "Le Keurtis": { lat: 4.0274556, lon: 9.6989838 }, // OSM node/4052923948
        "Le Kevazingo Snack Bar": { lat: 4.0049948, lon: 9.8028416 }, // OSM node/4447691251
        "Le Mozart Snack bar": { lat: 4.0017557, lon: 9.8044893 }, // OSM node/4447691232
        "Le Ndomba": { lat: 4.0853837, lon: 9.7746875 }, // OSM node/14011057507
        "Le Palais": { lat: 4.0433187, lon: 9.6871406 }, // OSM node/4405423045
        "Le Paqubot": { lat: 4.0247025, lon: 9.6682633 }, // OSM node/4609614102
        "Le Paquebot": { lat: 4.0235182, lon: 9.6687228 }, // OSM node/4611959289
        "Le Pekin Plus": { lat: 4.0267395, lon: 9.6999826 }, // OSM way/410002562
        "le Pouc'Key": { lat: 4.0828679, lon: 9.7463115 }, // OSM node/1110840457
        "Le Speed Snack Bar": { lat: 4.0953854, lon: 9.6473103 }, // OSM way/298311135
        "Le Spoon": { lat: 4.0471675, lon: 9.6936603 }, // OSM node/4527096454
        "Le Tournebroche": { lat: 4.0500764, lon: 9.6953218 }, // OSM node/4523351560
        "Les Merveilles Plus": { lat: 4.0274835, lon: 9.7034407 }, // OSM node/12750500827
        "Les Palétuviers": { lat: 4.0760624, lon: 9.6849369 }, // OSM node/8544755917
        "Libanais snack club": { lat: 4.0613537, lon: 9.7847225 }, // OSM way/300469399
        "LMD": { lat: 4.0488899, lon: 9.6968451 }, // OSM node/4543647559
        "Maison H coffee": { lat: 4.0268179, lon: 9.7002288 },
        "maison solaire": { lat: 4.0813952, lon: 9.7513446 }, // OSM node/4382170130
        "Majestic": { lat: 4.0834454, lon: 9.7457927 }, // OSM node/1110772375
        "Makala party": { lat: 4.0755936, lon: 9.7172991 }, // OSM node/5303582624
        "Mama Africa": { lat: 4.0457511, lon: 9.6951176 }, // OSM node/10212482817
        "Mediterranée": { lat: 4.0498279, lon: 9.6946710 }, // OSM node/1128280098
        "Monogram": { lat: 4.0154485, lon: 9.7277605 }, // OSM node/13252620806
        "New foods": { lat: 4.0657641, lon: 9.6817270 }, // OSM way/299551893
        "Nors Seafood Restaurant": { lat: 4.0882652, lon: 9.7519453 }, // OSM node/12855549739
        "O'GoodFood": { lat: 4.0368186, lon: 9.6907659 }, // OSM node/13205154914
        "OK Foods": { lat: 4.0879439, lon: 9.6642264 }, // OSM way/298436137
        "Okinawa": { lat: 4.0252267, lon: 9.6954138 }, // OSM way/299538637
        "O’porc": { lat: 4.0922515, lon: 9.7470890 }, // OSM node/8397613517
        "Paul": { lat: 4.0425929, lon: 9.6874511 },
        "Pizza Hut": { lat: 4.0955646, lon: 9.7365701 },
        "Planete Njeka Snack Bar": { lat: 4.0074529, lon: 9.8010702 }, // OSM node/4447691262
        "Poisson braisé Laquintini": { lat: 4.0478982, lon: 9.7005530 }, // OSM node/8119349517
        "Réfectoire Ucac-Icam": { lat: 3.9705357, lon: 9.7916181 }, // OSM way/855780466
        "Restaurant de Rue": { lat: 4.0485102, lon: 9.7009067 }, // OSM node/4356028296
        "Restaurant LAURA": { lat: 4.0656770, lon: 9.7423217 }, // OSM node/4778493230
        "Restaurant Moderne": { lat: 4.0471498, lon: 9.7285741 }, // OSM way/299827045
        "Restaurant queen delice": { lat: 3.9688310, lon: 9.7903033 }, // OSM node/7132268630
        "restaurant toton samy": { lat: 4.0677120, lon: 9.7102164 }, // OSM node/4393873411
        "Safari": { lat: 4.0442181, lon: 9.6872803 }, // OSM way/299544766
        "Saga Africa": { lat: 4.051136, lon: 9.6955559 },
        "Salle de fête": { lat: 4.0867614, lon: 9.7348627 }, // OSM node/12752425437
        "SERVICE PLUS": { lat: 4.0538016, lon: 9.7015753 }, // OSM way/435924961
        "Snack bar la différence": { lat: 4.0535979, lon: 9.7647752 }, // OSM node/10727081960
        "Snack Bar Yassa": { lat: 4.0079796, lon: 9.8013640 }, // OSM node/4447691261
        "Socafer": { lat: 4.0458030, lon: 9.7249074 }, // OSM way/410048062
        "T-Point Café": { lat: 4.0137014, lon: 9.7173177 }, // OSM node/13956377193
        "Tchop et Yamo": { lat: 4.0909569, lon: 9.7413269 },
        "Tchop Space": { lat: 4.0896321, lon: 9.7371223 }, // OSM node/12752670764
        "Thai restaurant": { lat: 4.0231756, lon: 9.6981110 }, // OSM node/4620216989
        "The Mouth Garden": { lat: 4.0812010, lon: 9.6694593 }, // OSM node/10805378505
        "The Sky Lounge and Restaurant": { lat: 4.0495113, lon: 9.6950244 }, // OSM node/11415711247
        "TonTon Samy": { lat: 4.0690578, lon: 9.7087255 }, // OSM node/1110849962
        "Tourne dos madame GABANE": { lat: 4.0435917, lon: 9.6853937 }, // OSM node/5269281524
        "White House": { lat: 4.0238291, lon: 9.7009732 }, // OSM node/10697304605
// --- RESTAURANTS ET RESTAURATION — BARS ET VIE NOCTURNE (21 lieux) ---
        "Ambassador Bar": { lat: 4.0816906, lon: 9.6592063 }, // OSM way/298436019
        "Bebop": { lat: 4.0253399, lon: 9.6981646 }, // OSM node/5030523723
        "Bottle Dance Bar": { lat: 4.0798276, lon: 9.6587232 }, // OSM node/4440834574
        "Complexe Casyan": { lat: 4.0740206, lon: 9.6764760 }, // OSM node/7713399886
        "Douala Bar": { lat: 4.0473669, lon: 9.6997670 }, // OSM node/4535780623
        "Equinox Bar": { lat: 4.0504056, lon: 9.7001123 }, // OSM node/7264640619
        "Escale Bar": { lat: 4.1034909, lon: 9.6364982 }, // OSM way/298329331
        "Hong Kong City": { lat: 4.0767370, lon: 9.6642487 }, // OSM node/4441800318
        "Ibiza Club": { lat: 4.0535466, lon: 9.6979894 }, // OSM node/4524060076
        "L'Olympia": { lat: 4.0453748, lon: 9.6880164 }, // OSM way/294261734
        "La Folie Douce": { lat: 4.0919642, lon: 9.7466828 }, // OSM node/5923727486
        "Las Vegas VIP": { lat: 4.0825382, lon: 9.7293363 }, // OSM node/6696017885
        "Le BAO": { lat: 4.1546653, lon: 9.6137764 }, // OSM way/363275542
        "Mama mia Lounge": { lat: 4.0243566, lon: 9.6978529 }, // OSM node/8458883920
        "New Eldorado vip bar": { lat: 4.1125019, lon: 9.6451559 }, // OSM node/4437403983
        "OPIUM LOUNGE": { lat: 4.0922837, lon: 9.7414417 },
        "Rendez-Vous Bar Dancing": { lat: 4.1025841, lon: 9.6367947 }, // OSM way/298323912
        "Rocks Bar": { lat: 4.0245024, lon: 9.7017140 }, // OSM node/4259597176
        "SUN CITY": { lat: 4.0738794, lon: 9.6837805 },
        "Therapy Lounge": { lat: 4.0245017, lon: 9.7046577 }, // OSM way/299616975
        "ZION LUV": { lat: 4.050267, lon: 9.6972159 },
// --- CINÉMAS, CULTURE ET BIBLIOTHÈQUES (11 lieux) ---
        "CanalOlympia Bessengué": { lat: 4.0554294, lon: 9.7121274 }, // OSM way/881966906
        "Castel Hall": { lat: 4.0324144, lon: 9.6945052 }, // OSM node/4340982089
        "Doual'Art": { lat: 4.0435749, lon: 9.6871222 }, // OSM way/294261723
        "Foyer Touristique et Culturel de Bwadibo": { lat: 4.0991317, lon: 9.5774269 }, // OSM way/363295092
        "Genesis Cinema": { lat: 4.0223748, lon: 9.7197697 }, // OSM node/13067945466
        "L'Eden": { lat: 4.0546380, lon: 9.7150348 }, // OSM way/299702166
        "Musée Maritime": { lat: 4.0386218, lon: 9.6844456 }, // OSM way/322262590
        "Omnisport Cine Plaza": { lat: 4.0586161, lon: 9.7231140 }, // OSM way/299774304
        "Palais de la Culture Sawa": { lat: 4.0447500, lon: 9.6909943 }, // OSM way/1244876522
        "Salle des Fête": { lat: 4.1163164, lon: 9.5773412 },
        "Salle des Fêtes d'Akwa": { lat: 4.0505954, lon: 9.703036 },
// --- PATRIMOINE ET SITES TOURISTIQUES (8 lieux) ---
        "Ancien Hôpital Général": { lat: 4.0400435, lon: 9.6847592 }, // OSM way/299539855
        "Ancien hôpital général de Douala": { lat: 4.0407355, lon: 9.6844407 },
        "Ancien Palais des Rois Bell": { lat: 4.0433941, lon: 9.6871429 }, // OSM way/294261724
        "Ancien Siège Woermann Linie": { lat: 4.0453579, lon: 9.6862640 }, // OSM way/299538892
        "la Nouvelle Liberté": { lat: 4.0641991, lon: 9.7068508 }, // OSM node/2061315571
        "Sud-Obelisk": { lat: 4.0431652, lon: 9.6871941 }, // OSM node/2978243796
        "Unknown Soldier": { lat: 4.0429231, lon: 9.6864448 }, // OSM node/4191970782
        "Villa Mandessi Bell": { lat: 4.0451149, lon: 9.6885374 }, // OSM way/299543339
// --- PATRIMOINE ET SITES TOURISTIQUES — CIMETIÈRES ET LIEUX FUNÉRAIRES (16 lieux) ---
        "Cimetière Bojongo": { lat: 4.0882207, lon: 9.6207552 },
        "Cimetière d'Akwa Nord": { lat: 4.0767022, lon: 9.7185814 },
        "Cimetière de Beach": { lat: 4.1552526, lon: 9.6627907 },
        "Cimetière de Bomono ba-gedou": { lat: 4.1586517, lon: 9.6124933 },
        "Cimetière de Bomono Baguegue 1": { lat: 4.1407346, lon: 9.5906174 },
        "Cimetière de Bonendale": { lat: 4.117332, lon: 9.6516556 },
        "Cimetière de Deido": { lat: 4.0634296, lon: 9.7154996 },
        "Cimetière de Mabanda": { lat: 4.0733941, lon: 9.6710387 },
        "Cimetière de Ndogsimbi": { lat: 4.041088, lon: 9.7350544 },
        "Cimetière de Ndokoti": { lat: 4.0460255, lon: 9.7362588 },
        "Cimetière de New Bell": { lat: 4.030329, lon: 9.6981876 },
        "Cimetière de Ngodi": { lat: 4.0479788, lon: 9.7071166 },
        "Cimetière du Bois des Singes": { lat: 4.0076567, lon: 9.7113679 },
        "Cimetière Logbessou": { lat: 4.0817853, lon: 9.7815737 },
        "Cimetière Municipal": { lat: 4.0436146, lon: 9.69327 },
        "ESSANGUI Hélène": { lat: 4.0931279, lon: 9.7598601 },
// --- LIEUX DE CULTE (50 lieux) ---
        "\"EPC, Eglise Presbyterienne du Cameroun\"": { lat: 4.0921766, lon: 9.7596488 }, // OSM way/300372643
        "Baptist Church Ndobo": { lat: 4.101431, lon: 9.6342787 },
        "Baptist Church Ndogpassi 3": { lat: 3.9985288, lon: 9.7657969 },
        "Carrefour Deux Eglises": { lat: 4.0429040, lon: 9.7062184 }, // OSM node/4524773841
        "Cathédrale St. Pierre et St. Paul": { lat: 4.0442451, lon: 9.6926376 }, // OSM way/212641141
        "Catholic Church Mambanda": { lat: 4.0679836, lon: 9.6578011 },
        "Catholic Church Sodiko": { lat: 4.0964202, lon: 9.6556876 },
        "Chapelle de l'EELC Douala Rédemption": { lat: 4.0132915, lon: 9.7310393 }, // OSM node/5269281523
        "Chapelle St Archange Raphael Sodiko": { lat: 4.1158007, lon: 9.6640666 },
        "Chapelle Ucac-Icam": { lat: 3.9700741, lon: 9.7924033 },
        "chez les Nguefack cmci": { lat: 4.0688848, lon: 9.7215989 }, // OSM node/14413757601
        "EEC Cité Berge": { lat: 3.9973210, lon: 9.7471531 }, // OSM node/3074852463
        "Eglise Catholique Boko": { lat: 3.9918563, lon: 9.7653201 },
        "Eglise Catholique de Newtown": { lat: 4.0140157, lon: 9.727737 },
        "Eglise Catholique de Yato": { lat: 4.1513398, lon: 9.5583725 },
        "Église catholique ngwele": { lat: 4.0875285, lon: 9.6472339 },
        "Eglise Catholique Pk 11": { lat: 4.0535107, lon: 9.7785844 },
        "Eglise de Bonalembé": { lat: 4.0525911, lon: 9.6973146 },
        "Église de washington": { lat: 4.0824999, lon: 9.6516158 }, // OSM node/4444144972
        "Eglise évangélique de Deido": { lat: 4.0652637, lon: 9.7074926 },
        "Église Évangélique de Makepe": { lat: 4.0841317, lon: 9.7553325 },
        "Eglise Evangelique du Cameroun Bojongo": { lat: 4.0868942, lon: 9.6210081 },
        "Eglise Evangélique du Cameroun Paroisse de Bwadibo": { lat: 4.1172971, lon: 9.5789567 },
        "Église Nyalla judce": { lat: 4.026384, lon: 9.7900196 },
        "Eglise Presbyterienne du Cameroon PK 8": { lat: 4.0465491, lon: 9.7588316 },
        "Église Presbytérienne Ndobo": { lat: 4.105052, lon: 9.634703 },
        "Église Saint-Constantin et Sainte-Hélène": { lat: 4.0432339, lon: 9.7069134 }, // OSM way/299613443
        "EPC Paroisse Manogla pk 10": { lat: 4.0506503, lon: 9.7752818 },
        "Full Gospel Mission Church de Mabanda St Richard qautier": { lat: 4.072151, lon: 9.6552616 },
        "Mission Catholique de Bomono-ba-Jedou": { lat: 4.1575074, lon: 9.6111513 },
        "Mosqué de Ndobo": { lat: 4.0999836, lon: 9.6437599 },
        "Mosque Ndobo": { lat: 4.1013379, lon: 9.6456453 }, // OSM way/298313809
        "Mosquée Bilal": { lat: 4.0130358, lon: 9.7221251 }, // OSM node/13998605186
        "Mosquée Centrale": { lat: 4.0370561, lon: 9.7045540 }, // OSM way/454491416
        "Mosquée Fadil": { lat: 4.0362325, lon: 9.7407469 }, // OSM way/457498252
        "Notre Dame des 7 Douleurs": { lat: 4.0318049, lon: 9.7176516 }, // OSM way/299769009
        "Paroisse Antioche Bonamoussadi": { lat: 4.0903287, lon: 9.7407462 },
        "Paroisse de New Bell 1": { lat: 4.0281189, lon: 9.711228 },
        "Paroisse Saint Michel": { lat: 4.1426714, lon: 9.5913426 }, // OSM way/363286114
        "Paroisse St Francois Xavier d'Oyack": { lat: 4.024932, lon: 9.7414068 },
        "Presbytarian Church Ndobo": { lat: 4.1037206, lon: 9.6371916 },
        "Presbyterian Church Bonabéri": { lat: 4.0799111, lon: 9.6662162 },
        "Saint Gregory the Great parish": { lat: 4.1012258, lon: 9.6339397 }, // OSM way/298311150
        "Saint Paul de Nylon": { lat: 4.0405059, lon: 9.7260544 },
        "Saint Simon De Kondi": { lat: 4.0473212, lon: 9.757636 },
        "Salle de Royaume de Temoins de Jehovah": { lat: 4.0705878, lon: 9.6635836 }, // OSM way/298446514
        "Street into Mission Evangelique vie et paix du Cameroon": { lat: 4.0476578, lon: 9.7632860 }, // OSM node/4413468290
        "Temple du Centenaire": { lat: 4.0507260, lon: 9.6920642 }, // OSM way/299539066
        "U.E.B.C Church Mambanda": { lat: 4.0716819, lon: 9.6662794 },
        "Zion Baptist Church": { lat: 4.0880090, lon: 9.6544993 }, // OSM node/4444144976
        "Bethel des Témoins de Jéhovah": { lat: 4.082175299999999, lon: 9.777342899999999 },
      "Salle d'assemblée des Témoins de Jéhovah": { lat: 4.081791399999999, lon: 9.7783111 },
// --- QUARTIERS ET SECTEURS (300 lieux) ---
        "Akwa": { lat: 4.0525440, lon: 9.6963304 }, // OSM node/401736801
        "Akwa Palace": { lat: 4.0499868, lon: 9.6955191 }, // OSM way/456011466
        "Ancien Dalip": { lat: 4.0460192, lon: 9.6986773 }, // OSM node/4524645706
      "Bépanda Omnisports": { lat: 4.0541289, lon: 9.7240899 },
"Carrefour PK8": { lat: 4.0460787, lon: 9.7536358 },
"Carrefour Logbessou": { lat: 4.0804309, lon: 9.7818621 },
"Rond point Bonamoussadi": { lat: 4.0923989, lon: 9.7370004 },
"Bonamoussadi (Carrefour Market)": { lat: 4.0963278, lon: 9.7362972 },
"Carrefour Kotto Immeuble": { lat: 4.0924539, lon: 9.7520645 },
"New-Bell (Carrefour Anatole)": { lat: 4.0360562, lon: 9.7038825 },
        "Ange Raphael": { lat: 4.0225624, lon: 9.7017512 }, // OSM node/5120947747
        "Ba Djérou": { lat: 4.1562312, lon: 9.6226058 },
        "Ba Mbengué 1": { lat: 4.1345599, lon: 9.5927088 },
        "Ba Mbengué 2": { lat: 4.1499, lon: 9.5892258 },
        "Babenga": { lat: 4.1069379, lon: 9.5759624 },
        "Babylone": { lat: 4.0261148, lon: 9.7085218 }, // OSM node/957643671
        "Bakoko": { lat: 4.1250375, lon: 9.588971 },
        "Bali": { lat: 4.0399946, lon: 9.6930482 }, // OSM node/923991867
        "Bangue": { lat: 4.1056394, lon: 9.7528416 }, // OSM node/923991887
        "Bayis": { lat: 4.1116212, lon: 9.8152313 }, // OSM node/923991878
        "Beedi": { lat: 4.0611714, lon: 9.7662924 }, // OSM node/732125844
        "Békoko": { lat: 4.115293, lon: 9.5790371 },
        "Békouma": { lat: 4.1595021, lon: 9.5852339 },
        "Bépanda": { lat: 4.0565417, lon: 9.7227206 }, // OSM node/732146009
        "Bepele": { lat: 4.1058985, lon: 9.6223042 }, // OSM node/3678533599
        "Besseke": { lat: 4.0726387, lon: 9.6804632 }, // OSM node/923991875
        "Bessengue": { lat: 4.0292338, lon: 9.7966293 },
        "Bete Akwa": { lat: 4.0463862, lon: 9.6999920 }, // OSM way/457427462
        "Biendendé": { lat: 4.1469706, lon: 9.6517226 }, // OSM way/363392243
        "Bikoro": { lat: 3.9729089, lon: 9.6476968 },
        "Billonguè": { lat: 4.0091301, lon: 9.7410398 }, // OSM node/14086326993
        "Bilola": { lat: 3.8452648, lon: 9.8729872 },
        "BM makepe": { lat: 4.0809592, lon: 9.7553171 }, // OSM node/3675363236
        "Bois des Singes": { lat: 4.0080364, lon: 9.7079395 }, // OSM node/923991897
        "Bojongo": { lat: 4.0866081, lon: 9.6190381 }, // OSM node/4476903210
        "Bolondo": { lat: 3.8060849, lon: 9.5607107 },
        "Bomkoul": { lat: 4.0949123, lon: 9.8026592 }, // OSM node/923991876
        "Bonaberi": { lat: 4.0822098, lon: 9.6649718 }, // OSM node/331132274
        "BONABERIE GENERAL": { lat: 4.0951947, lon: 9.6500481 },
        "Bonadindé": { lat: 4.1482856, lon: 9.6287766 },
        "Bonadiwoto": { lat: 4.0161627, lon: 9.7217454 }, // OSM node/732146578
        "Bonadouma": { lat: 4.0287340, lon: 9.6998938 }, // OSM node/923991911
        "Bonadouma II": { lat: 4.0190947, lon: 9.7011987 }, // OSM node/732130535
        "Bonadoumbe": { lat: 4.0230872, lon: 9.6988735 }, // OSM node/923991881
        "Bonagang": { lat: 4.0997421, lon: 9.737113 },
        "Bonajinje": { lat: 4.0654728, lon: 9.7130541 }, // OSM node/923991886
        "Bonamatoumbe": { lat: 4.0952147, lon: 9.6711081 }, // OSM node/732136620
        "Bonambape": { lat: 4.0762703, lon: 9.6755731 }, // OSM node/732128440
        "Bonambwasse": { lat: 4.1527436, lon: 9.6740245 },
        "Bonaminkano": { lat: 4.0820341, lon: 9.6755490 }, // OSM node/732125901
        "Bonamouang": { lat: 4.0829325, lon: 9.7216240 }, // OSM node/732136832
        "Bonamoudourou": { lat: 4.0618500, lon: 9.7175800 }, // OSM node/732139144
        "Bonamoussadi": { lat: 4.0943540, lon: 9.7393663 }, // OSM node/923991898
        "Bonamoussadi Village": { lat: 4.10023, lon: 9.737222 },
        "Bonamoussongo": { lat: 4.0717211, lon: 9.7254947 }, // OSM node/923991882
        "Bonamouti": { lat: 4.0717537, lon: 9.7144253 }, // OSM node/732147509
        "Bonangando": { lat: 4.1525705, lon: 9.666984 },
        "Bonangang": { lat: 4.1056467, lon: 9.7445050 }, // OSM node/923991883
        "Bonanjo": { lat: 4.0430240, lon: 9.6864962 }, // OSM node/923991868
        "Bonanloka": { lat: 4.0139573, lon: 9.7327861 }, // OSM node/732147399
        "Bonantone": { lat: 4.0618085, lon: 9.7075205 }, // OSM node/732129969
        "Bonapriso": { lat: 4.0256151, lon: 9.6930153 }, // OSM node/923991909
        "Bonateki": { lat: 4.0703304, lon: 9.7175548 }, // OSM node/4511232654
        "Bonatene": { lat: 4.0657787, lon: 9.7076223 }, // OSM node/923991870
        "Bonendale 1": { lat: 4.1122222, lon: 9.6375552 }, // OSM node/732124800
        "Bonendale 2": { lat: 4.1164184, lon: 9.6544209 }, // OSM node/732150309
        "Bonewonda": { lat: 4.0755225, lon: 9.7190991 }, // OSM node/923991903
        "Bonlangerie Belavie Agence de Nyalla": { lat: 4.032901, lon: 9.7877665 },
        "Brazzaville": { lat: 4.0233735, lon: 9.7292726 }, // OSM node/923991880
        "BRIGARDE BONABERIE II": { lat: 4.0983541, lon: 9.6237570 }, // OSM node/4344498234
        "Buea I": { lat: 3.7502628, lon: 9.6613316 },
        "Bwadibo": { lat: 4.0925155, lon: 9.5825891 },
        "Bwapé": { lat: 4.0270124, lon: 9.6223231 },
        "Camp Yabassi": { lat: 4.0431861, lon: 9.7092426 }, // OSM node/923991889
        "Carrefour": { lat: 4.0858148, lon: 9.7675417 }, // OSM node/12753176017
        "Carrefour 3 Baham": { lat: 4.0698676, lon: 9.7267781 }, // OSM node/732145546
        "Carrefour Alhadji": { lat: 4.0687563, lon: 9.6563890 }, // OSM node/4440835989
        "Carrefour Alphonse": { lat: 4.0004064, lon: 9.7644208 }, // OSM node/4446073899
        "Carrefour Amacam": { lat: 4.0525611, lon: 9.6953681 }, // OSM node/4475338356
        "Carrefour Andem": { lat: 4.0869015, lon: 9.7654453 }, // OSM node/4475338357
        "Carrefour Baobab": { lat: 4.1038996, lon: 9.7429496 }, // OSM node/6683412087
        "Carrefour Basson": { lat: 4.0807626, lon: 9.7716482 }, // OSM node/4535658529
        "Carrefour Block 7": { lat: 4.0775048, lon: 9.6596847 }, // OSM node/732131648
        "Carrefour bon blanc": { lat: 4.0231887, lon: 9.7647238 }, // OSM node/10968017905
        "Carrefour Bonabassem": { lat: 4.0710983, lon: 9.7187862 }, // OSM node/732123988
        "Carrefour BP Cité": { lat: 4.0473693, lon: 9.7284280 }, // OSM node/732152205
        "Carrefour Casmando": { lat: 4.0698297, lon: 9.7293801 }, // OSM node/732123979
        "Carrefour CCC": { lat: 4.0335557, lon: 9.7402439 }, // OSM node/4475442047
        "Carrefour Chicago": { lat: 4.0031962, lon: 9.7705780 }, // OSM node/732148859
        "Carrefour Chico": { lat: 4.0704557, lon: 9.6532568 }, // OSM node/4440835283
        "Carrefour de Garage": { lat: 4.0718958, lon: 9.6747529 }, // OSM node/4444155071
        "Carrefour de l'Air": { lat: 4.0198627, lon: 9.7011758 }, // OSM node/4536692524
        "Carrefour Deido Plage": { lat: 4.0688502, lon: 9.7119326 }, // OSM node/732118162
        "Carrefour Dernier Poteau": { lat: 4.0379173, lon: 9.7204324 }, // OSM node/4510498738
        "Carrefour des ruelles": { lat: 4.0652754, lon: 9.7209836 }, // OSM node/7017133446
        "Carrefour Espoir": { lat: 4.0230257, lon: 9.7469408 }, // OSM node/7036458747
        "Carrefour Eto'o": { lat: 4.0870560, lon: 9.7438087 }, // OSM node/4475338358
        "Carrefour Etoo": { lat: 4.0870735, lon: 9.7440198 }, // OSM node/6715387486
        "Carrefour Express": { lat: 4.0827223, lon: 9.7655549 }, // OSM node/732144599
        "Carrefour Fraternité": { lat: 4.0647772, lon: 9.7293484 }, // OSM node/4402797212
        "Carrefour Garden logbaba": { lat: 4.0341274, lon: 9.7644680 }, // OSM node/4414657922
        "Carrefour grand towoh": { lat: 4.1139168, lon: 9.6312480 }, // OSM node/4472464059
        "carrefour haute tension": { lat: 4.0570887, lon: 9.7684782 }, // OSM node/14129315502
        "Carrefour KM": { lat: 4.0995735, lon: 9.7410248 }, // OSM node/4332399882
        "Carrefour La Manne": { lat: 4.0488517, lon: 9.6903877 }, // OSM node/3048151562
        "Carrefour Lycée de Makepe": { lat: 4.0826317, lon: 9.7570327 }, // OSM node/732138735
        "Carrefour Menoserie": { lat: 4.0854609, lon: 9.7684108 }, // OSM node/4475338359
        "Carrefour Ndokoti": { lat: 4.0437742, lon: 9.7431494 }, // OSM node/732151028
        "Carrefour Nelson Mandela": { lat: 4.0118142, lon: 9.7322941 }, // OSM node/3872384676
        "Carrefour Ngann Yonn": { lat: 4.0863360, lon: 9.7694872 }, // OSM node/732122660
        "Carrefour Nyalla Rail": { lat: 4.0346692, lon: 9.7786977 }, // OSM node/732132267
        "Carrefour Patrick Boma": { lat: 4.0785777, lon: 9.7454278 }, // OSM node/4475338360
        "Carrefour Safari": { lat: 4.0769011, lon: 9.7306438 }, // OSM node/4397257003
        "Carrefour Saint Nicolas": { lat: 4.0203234, lon: 9.7614781 }, // OSM node/13915099035
        "Carrefour Sodiko": { lat: 4.0900536, lon: 9.6609726 }, // OSM way/587509969
        "Carrefour Soudanaise": { lat: 4.0480479, lon: 9.6942565 }, // OSM node/4523351570
        "Carrefour Tiff": { lat: 4.0445701, lon: 9.6975318 }, // OSM node/4524645711
        "Carrefour Tonnerre": { lat: 4.0721007, lon: 9.7268416 }, // OSM node/732127935
        "Carrefour Tunnel Logbaba": { lat: 4.0357113, lon: 9.7519975 }, // OSM node/732119045
        "Carrefour Yassa": { lat: 4.0006054, lon: 9.8053236 }, // OSM node/4475125966
        "Carrefour Yoro Joss": { lat: 4.0968511, lon: 9.7410348 }, // OSM node/4475338362
        "CCA Akwa": { lat: 4.0438809, lon: 9.7021780 }, // OSM node/4524691147
        "CEGET Bilingue de Bonaberi": { lat: 4.0817097, lon: 9.6678925 }, // OSM way/303219315
        "Centrale Thermique de Yassa": { lat: 3.9963032, lon: 9.8194085 }, // OSM node/9972534217
        "Centrale thermique de Yassa-Dibamba": { lat: 3.9962809, lon: 9.8197187 }, // OSM way/454407399
        "Centre de l'Artisanat Feminin d'AKWA CARFEM": { lat: 4.0501675, lon: 9.7042167 }, // OSM node/3074851777
        "Centre Multifonction de Bepanda": { lat: 4.0578945, lon: 9.7221364 }, // OSM node/4419001719
        "Cercle Municipal de Bonaberi": { lat: 4.0703209, lon: 9.6841666 }, // OSM node/7713307002
        "CETIC de DOUALA AKWA": { lat: 4.0506315, lon: 9.7042972 }, // OSM node/3074851768
        "Cité des agents de maitrise (SOCAPALM)": { lat: 4.1565255, lon: 9.5768973 },
        "Cité Des Palmiers": { lat: 4.0542657, lon: 9.7640556 }, // OSM node/732147708
        "Cité SIC": { lat: 4.0539142, lon: 9.7307181 }, // OSM node/1315046994
        "Clavio Akwa": { lat: 4.0510234, lon: 9.6971761 },
        "Club Nautique Marina 2000": { lat: 4.0065209, lon: 9.7016367 }, // OSM node/3048201789
        "CNPS BONABERI": { lat: 4.0775729, lon: 9.6724889 }, // OSM node/7713485885
        "COGENI Agence Village": { lat: 4.0054009, lon: 9.7542687 },
        "Congo": { lat: 4.0373892, lon: 9.7053201 }, // OSM node/923991902
        "Dahomey": { lat: 3.8676952, lon: 9.621917 },
        "Deido Palace": { lat: 4.0613468, lon: 9.7064838 }, // OSM way/299615930
        "Denver": { lat: 4.0915045, lon: 9.7323226 }, // OSM node/1110299419
        "Dibombari": { lat: 4.1308298, lon: 9.6845332 }, // OSM way/363392246
        "Didom II": { lat: 4.0141502, lon: 9.7430749 }, // OSM node/957643686
        "Djébalé": { lat: 4.1083604, lon: 9.6993828 },
        "Djouki": { lat: 4.1426565, lon: 9.6210464 },
        "Dogué": { lat: 3.7780766, lon: 9.7967684 }, // OSM way/820399217
        "Domaine Universitaire": { lat: 4.0596227, lon: 9.7401261 }, // OSM node/923991907
        "Dongo I": { lat: 3.9197035, lon: 9.703812 },
        "Dongo II": { lat: 3.9223209, lon: 9.7144515 },
        "Enclave de Souelaba-Mbiako": { lat: 3.7088793, lon: 9.6427541 }, // OSM relation/14090272
        "Enongo": { lat: 4.1619362, lon: 9.7157666 }, // OSM way/363392255
        "Entrée Cité de la Paix": { lat: 4.0418134, lon: 9.7273215 }, // OSM node/10591293507
        "Epaka I": { lat: 3.7715898, lon: 9.6136854 },
        "Epaka II": { lat: 3.7762358, lon: 9.6117151 },
        "Epassi": { lat: 3.8309104, lon: 9.6939971 },
        "EPMB MAKÉPÉ MATURITÉ": { lat: 4.0567487, lon: 9.7330286 }, // OSM node/3074852489
        "Ewoulo": { lat: 4.1668836, lon: 9.6641184 }, // OSM way/363392252
        "Feu Rouge Bessengué": { lat: 4.0591545, lon: 9.7112817 }, // OSM node/4511233082
        "Garde-fou": { lat: 4.0301577, lon: 9.7233562 }, // OSM node/13064198478
        "Gendamerie de Yassa": { lat: 4.0013779, lon: 9.8054846 }, // OSM way/300498821
        "Grand Hangar": { lat: 4.0802347, lon: 9.6626969 }, // OSM node/732131207
        "Île Djebale": { lat: 4.1100726, lon: 9.7079824 },
        "Île Manoka": { lat: 3.8062822, lon: 9.6454364 },
        "Immeuble CHOUPO": { lat: 4.0264395, lon: 9.6994616 },
        "Japoma": { lat: 4.032334, lon: 9.8226875 },
        "Kambo": { lat: 4.0236763, lon: 9.7941289 }, // OSM node/923991892
        "Kengué": { lat: 4.1626032, lon: 9.6292232 }, // OSM way/379226286
        "KM 6": { lat: 4.0379991, lon: 9.7206786 }, // OSM node/923991910
        "Kombo": { lat: 4.0233407, lon: 9.5526016 },
        "Koo": { lat: 3.9758084, lon: 9.6338438 },
        "Koto": { lat: 4.1003794, lon: 9.7555747 }, // OSM node/732145852
        "Koumassi": { lat: 4.0357924, lon: 9.6932786 }, // OSM node/923991872
        "La Falaise Bonanjo": { lat: 4.0464512, lon: 9.6879498 }, // OSM way/410226820
        "Le Majestic Akwa": { lat: 4.0549241, lon: 9.6976720 }, // OSM way/299607270
        "Le Majestic d'Akwa": { lat: 4.0546309, lon: 9.6982135 }, // OSM node/4522318303
        "Lendi": { lat: 4.1247825, lon: 9.7753159 },
        "Lobe": { lat: 4.0990957, lon: 9.6554455 }, // OSM node/5790027484
        "Logbessou I": { lat: 4.0844731, lon: 9.7842289 }, // OSM node/923991895
        "Logbessou II": { lat: 4.0810919, lon: 9.7970314 }, // OSM node/923991905
        "Logbessou Pk.14": { lat: 4.078836, lon: 9.7937039 },
        "Logements sociaux de Mbanga Bakoko": { lat: 4.0041046, lon: 9.7933473 },
        "Logpom": { lat: 4.0769067, lon: 9.7711838 }, // OSM node/732147906
        "Mabanda": { lat: 4.0706087, lon: 9.6573311 }, // OSM node/5764157778
        "Madagascar": { lat: 4.0336510, lon: 9.7360237 }, // OSM node/923991901
        "Makepe II Bonamoussadi": { lat: 4.0826348, lon: 9.7545100 }, // OSM node/923991877
        "Makepe II Yonyong": { lat: 4.0671936, lon: 9.7308224 }, // OSM node/923991869
        "Makepe Palace": { lat: 4.0852686, lon: 9.7556641 }, // OSM way/410036663
        "Malangue": { lat: 4.0684699, lon: 9.7613769 }, // OSM node/923991885
        "Mapa": { lat: 3.7994182, lon: 9.7143317 },
        "Massoumbou - Chantiers": { lat: 4.0816938, lon: 9.8743093 },
        "Massoumbou Carrefour": { lat: 4.1276214, lon: 9.830906 },
        "Matanda Massadi": { lat: 3.9416871, lon: 9.6460264 },
        "Mbambou": { lat: 3.7509606, lon: 9.8787905 },
        "Mbandé": { lat: 3.8055520, lon: 9.8831972 }, // OSM way/792902791
        "Mbanga Bakoko": { lat: 4.0070341, lon: 9.7992035 }, // OSM node/2460695366
        "Mbokoto": { lat: 4.1499890, lon: 9.6063053 }, // OSM way/363399539
        "Mbongo": { lat: 3.8661608, lon: 9.8654385 },
        "Mboumboulang": { lat: 4.1784718, lon: 9.6256606 }, // OSM way/365528532
        "Missipi": { lat: 3.9457526, lon: 9.7421427 },
        "Mokake": { lat: 3.9195332, lon: 9.7659498 },
        "Moudimapondji": { lat: 4.1564484, lon: 9.6615506 },
        "Moukala Tanda": { lat: 4.0075448, lon: 9.5791189 },
        "Moukouké I": { lat: 3.7571817, lon: 9.5910648 },
        "Moukouké II": { lat: 3.7541068, lon: 9.5929503 },
        "Moulanga": { lat: 4.1463824, lon: 9.5511514 },
        "Mpandjo": { lat: 4.0963801, lon: 9.6717229 },
        "MRS Village": { lat: 4.0088320, lon: 9.7412931 }, // OSM node/4413468051
        "Ndobo": { lat: 4.1018152, lon: 9.6360158 }, // OSM node/732120179
        "Ndogbati": { lat: 4.0495046, lon: 9.7236832 }, // OSM node/732119292
        "Ndogbong": { lat: 4.0644714, lon: 9.7521285 }, // OSM node/923991899
        "Ndoghégdjong": { lat: 3.7688823, lon: 9.8753305 },
        "Ndogmbe": { lat: 4.0349769, lon: 9.7529055 }, // OSM node/732123677
        "Ndogpassi III": { lat: 4.0100854, lon: 9.7566698 }, // OSM node/1168413580
        "Ndogsimbi": { lat: 4.0404139, lon: 9.7311528 }, // OSM node/923991865
        "Ndokoti": { lat: 4.0434344, lon: 9.7436776 }, // OSM node/732123798
        "Ndonga": { lat: 3.8064647, lon: 9.8466629 }, // OSM way/792902792
        "New Bell": { lat: 4.0314849, lon: 9.7057582 }, // OSM node/732152105
        "New Deido": { lat: 4.0594866, lon: 9.7146748 }, // OSM node/923991908
        "Ngangue": { lat: 4.0207674, lon: 9.7068203 }, // OSM node/732123651
        "Ngodi": { lat: 3.9852675, lon: 9.7888708 },
        "Ngodi Bakoko": { lat: 3.98577, lon: 9.785696 },
        "Ngoma": { lat: 4.1141899, lon: 9.7881364 },
        "Ngwele": { lat: 4.0911188, lon: 9.6505071 }, // OSM node/4476903211
        "Nkolmbong": { lat: 4.1106619, lon: 9.8387236 },
        "Nkolminta": { lat: 4.0372098, lon: 9.7260913 }, // OSM node/732134565
        "Nkololoun": { lat: 4.0334598, lon: 9.7195305 }, // OSM node/923991894
        "Nkomba": { lat: 4.0715713, lon: 9.6733797 }, // OSM node/732125745
        "Nkondjock": { lat: 4.0506082, lon: 9.8603431 },
        "Nkondjok": { lat: 3.8876653, lon: 9.8700101 },
        "Nkongbong": { lat: 4.1502191, lon: 9.6848272 }, // OSM way/363392253
        "Nyalla Bassa": { lat: 4.0334103, lon: 9.7744243 }, // OSM node/923991904
        "Nyalla Etrangers": { lat: 4.0328835, lon: 9.7887296 }, // OSM node/923991890
        "Nyanga Kombo": { lat: 3.9694834, lon: 9.6895391 },
        "Nyangadou": { lat: 3.8590843, lon: 9.6370212 },
        "Nylon": { lat: 4.0282399, lon: 9.7307532 }, // OSM node/923991896
        "Nyonang": { lat: 3.9184277, lon: 9.7859592 }, // OSM way/96322646
        "Orphelinat St. Jean de DEIDO": { lat: 4.0663233, lon: 9.7132272 }, // OSM node/3074852723
        "Oyak": { lat: 4.0266304, lon: 9.7397861 }, // OSM node/957643660
        "Pindo": { lat: 4.0596128, lon: 9.7839646 }, // OSM node/923991873
        "Piti Dibamba": { lat: 3.9280507, lon: 9.8257251 },
        "PK8": { lat: 4.0470063, lon: 9.7578107 }, // OSM node/4536300076
        "Pointe Docteur": { lat: 4.0156080, lon: 9.6579378 }, // OSM node/3208654074
        "Pointe Olga": { lat: 3.9707303, lon: 9.6242702 }, // OSM node/208513860
        "Pont Noir": { lat: 4.0147817, lon: 9.7353613 }, // OSM node/4509698478
        "Pont Routier du Wouri vers Deido": { lat: 4.0716088, lon: 9.6931490 }, // OSM way/553571781
        "Pont sur le Wouri vers Bonaberi": { lat: 4.0717401, lon: 9.6931287 }, // OSM way/59272320
        "Prince Akwa": { lat: 4.0481290, lon: 9.7005683 }, // OSM node/4191970523
        "Quatre étages": { lat: 4.0932069, lon: 9.6584668 }, // OSM node/4367345390
        "Résidence A3 Maire de Dibombari": { lat: 4.1597575, lon: 9.6176506 },
        "Résidences CHOUPO": { lat: 4.05155, lon: 9.701647 },
        "Rhône Poulenc Maképé": { lat: 4.0846865, lon: 9.7552894 }, // OSM node/2993809802
        "Roi Akwa": { lat: 4.0468204, lon: 9.7003437 }, // OSM node/4191970781
        "Rond Point 4": { lat: 4.0605870, lon: 9.7032085 }, // OSM node/3048151567
        "Rond Point BP Cité": { lat: 4.0473420, lon: 9.7284180 }, // OSM node/4420372058
        "Rond Point Colonel Ndi": { lat: 4.0532046, lon: 9.7725904 }, // OSM node/732153699
        "Rond-Point de Deido": { lat: 4.0640884, lon: 9.7067837 }, // OSM node/3048151568
        "Rondpoint 1 to 1": { lat: 4.0718178, lon: 9.7281481 }, // OSM node/4402797224
        "Rondpoint Américaine": { lat: 4.0673906, lon: 9.7249885 }, // OSM node/4402797207
        "Rondpoint Bépanda Ambiance": { lat: 4.0623683, lon: 9.7298948 }, // OSM node/4402797211
        "Rondpoint Bépanda An 2000": { lat: 4.0658704, lon: 9.7235112 }, // OSM node/4402797203
        "Rondpoint Bon Fils": { lat: 4.0598634, lon: 9.7251192 }, // OSM node/4463474933
        "Rondpoint Boulangerie de la Paix": { lat: 4.0666653, lon: 9.7292587 }, // OSM node/4402797214
        "Rondpoint Dakar": { lat: 4.0253489, lon: 9.7351710 }, // OSM node/3075654044
        "Rondpoint Le Pauvre": { lat: 4.0667726, lon: 9.7242414 }, // OSM node/4402797206
        "Rondpoint Lycée Bépanda": { lat: 4.0703526, lon: 9.7243810 }, // OSM node/4402797227
        "Rondpoint OK Pressing": { lat: 4.0667738, lon: 9.7259241 }, // OSM node/4402797220
        "Rondpoint Sans Kalicon": { lat: 4.0666983, lon: 9.7279551 }, // OSM node/4402797219
        "Sainte Monique de Maképe": { lat: 4.0825083, lon: 9.7541168 },
        "Saker Bali": { lat: 4.0360656, lon: 9.6950751 },
        "Shell Village": { lat: 4.0091257, lon: 9.7410425 }, // OSM node/13068545683
        "Sissio": { lat: 3.8565688, lon: 9.7424054 },
        "Société Générale Cameroun Bali": { lat: 4.0363534, lon: 9.6940016 }, // OSM node/4525301089
        "Sodiko": { lat: 4.0977440, lon: 9.6623609 }, // OSM node/732131868
        "Songbikako": { lat: 4.0456961, lon: 9.7681459 }, // OSM node/732145775
        "Songué": { lat: 4.1489411, lon: 9.6808917 },
        "Souélaba": { lat: 3.8108601, lon: 9.5581721 },
        "TEXPPO - Bonamoussadi - Carrefour Maçon": { lat: 4.0864987, lon: 9.7409326 },
        "The White House Akwa": { lat: 4.0534554, lon: 9.698836 },
        "Tongo-Bassa": { lat: 4.0841384, lon: 9.7268707 }, // OSM way/301519432
        "Total Akwa": { lat: 4.0555383, lon: 9.6992138 }, // OSM way/410261528
        "TOTAL Bepanda Yoyong": { lat: 4.0659100, lon: 9.7317752 }, // OSM node/9152203217
        "TOTAL Carrefour Z": { lat: 4.0547778, lon: 9.7493386 }, // OSM node/3056587787
        "TOTAL Logpom": { lat: 4.0833768, lon: 9.7703447 }, // OSM node/9152250618
        "TOTAL Maképé": { lat: 4.0770060, lon: 9.7510823 }, // OSM node/4382170114
        "TOTAL Ndogpassi": { lat: 4.0101406, lon: 9.7489035 }, // OSM node/9151331717
        "TOTAL PK 12": { lat: 4.0646222, lon: 9.7875065 }, // OSM node/9152250717
        "Tourne dos Bonanjo": { lat: 4.0409312, lon: 9.6861820 }, // OSM node/6521096085
        "Tradex MAKEPE": { lat: 4.0838946, lon: 9.7453835 }, // OSM way/450716050
        "Tradex Yassa": { lat: 4.0008474, lon: 9.8049658 }, // OSM node/4413468079
        "UAT compagnie Bonaberie": { lat: 4.0849554, lon: 9.6607576 },
        "UBA Akwa": { lat: 4.0480674, lon: 9.6946849 }, // OSM node/6937118986
        "Vallée Bessengué": { lat: 4.0526728, lon: 9.7052693 }, // OSM node/732126683
        "Village": { lat: 4.0117740, lon: 9.7294207 }, // OSM node/1315048700
        "Village 3": { lat: 3.8598977, lon: 9.8682335 },
        "Village 4": { lat: 3.7812286, lon: 9.8773817 },
        "Village 5": { lat: 3.8563168, lon: 9.8542207 },
        "Village Artisanal Régional de Douala": { lat: 3.9919316, lon: 9.7976294 },
        "Village I": { lat: 3.8893894, lon: 9.852281 },
        "Washington": { lat: 4.0842012, lon: 9.6534023 }, // OSM node/4538130407
        "Yansoki": { lat: 3.9681898, lon: 9.7940657 },
        "Yassa": { lat: 3.9913253, lon: 9.8103803 }, // OSM node/923991900
        "Yassa Bakoko": { lat: 3.9905297, lon: 9.8056403 },
        "Yatika": { lat: 3.9773917, lon: 9.7947326 },
        "Yato": { lat: 4.1525543, lon: 9.5577216 },
        "Youmé I": { lat: 3.779648, lon: 9.586567 },
        "Youmé II": { lat: 3.777263, lon: 9.5754368 },
        "Youpwe": { lat: 4.0105092, lon: 9.6996140 }, // OSM node/923991871
        "Zusa Bassa": { lat: 4.1050886, lon: 9.8091756 }, // OSM node/923991891
// --- QUARTIERS ET SECTEURS — REPÈRES LOCAUX (2 lieux) ---
        "General Leclerc": { lat: 4.0431095, lon: 9.6854235 }, // OSM node/4191970521
        "lotophone": { lat: 4.0455038, lon: 9.6954921 }, // OSM node/5162744521
// --- PARCS ET ÉQUIPEMENTS DE LOISIRS (41 lieux) ---
        "Arène": { lat: 4.0944454, lon: 9.7360855 },
        "Avenir Futur Pros": { lat: 4.0520522, lon: 9.7655796 },
        "Bowling Lounge": { lat: 4.01717, lon: 9.7020998 },
        "chez papa martin": { lat: 4.0639540, lon: 9.7233090 }, // OSM node/9845637459
        "Club Hippique": { lat: 4.0076151, lon: 9.7023092 },
        "Complexe sportif de Japoma": { lat: 4.0053347, lon: 9.8248531 }, // OSM way/533192150
        "Douala Bercy": { lat: 4.050233, lon: 9.6974096 },
        "Edea Park": { lat: 4.0361604, lon: 9.7253966 }, // OSM node/8354115018
        "Express Union Stade Omnisport": { lat: 4.0574921, lon: 9.7221927 }, // OSM node/4419001718
        "Gymnase": { lat: 4.0344093, lon: 9.6906482 }, // OSM way/457736132
        "Kadji Sports Academy": { lat: 4.1361751, lon: 9.5528994 }, // OSM way/369297612
        "Manège": { lat: 4.0600491, lon: 9.7030885 }, // OSM node/6633294458
        "Parc de Bonaloka": { lat: 4.0278876, lon: 9.7247830 }, // OSM way/1147673420
        "Parc de jeux": { lat: 4.0467260, lon: 9.6898283 }, // OSM node/6615233385
        "Parc des Princes Bell": { lat: 4.0366904, lon: 9.6912769 }, // OSM way/59069550
        "Parc du Kondi": { lat: 4.0472039, lon: 9.7611324 }, // OSM way/1147675703
        "Parc du Mbanya": { lat: 4.0807057, lon: 9.7258360 }, // OSM way/1147658330
        "Parc du Tongo’a Bassa": { lat: 4.0621089, lon: 9.7313318 }, // OSM way/1147670139
        "Parc d’Akwa": { lat: 4.0437553, lon: 9.7037895 }, // OSM way/1147764835
        "Parc National de Douala-Edéa": { lat: 3.6217186, lon: 9.7349761 },
        "Parc Source Mbappé": { lat: 4.0531617, lon: 9.7277189 }, // OSM way/1147685463
        "Piscine de Ndogbong": { lat: 4.0600352, lon: 9.7454639 }, // OSM way/458556013
        "Piscine Planete - Djeka": { lat: 4.008209, lon: 9.8014023 },
        "Piscine Ucac-Icam": { lat: 3.9708718, lon: 9.7910641 },
        "Seamen's Mission swimming pool": { lat: 4.0483353, lon: 9.6915736 },
        "Stade Bomono ba-gedou": { lat: 4.1547389, lon: 9.6153269 },
        "Stade Camrail IPD": { lat: 4.0423643, lon: 9.7266640 }, // OSM node/10591293605
        "stade Cicam": { lat: 4.0530136, lon: 9.7378023 }, // OSM way/444125822
        "Stade de Bonamoussadi": { lat: 4.0945871, lon: 9.7396052 }, // OSM way/900485476
        "Stade de Japoma": { lat: 4.0053109, lon: 9.8251418 }, // OSM way/533192151
        "Stade de la Réunification": { lat: 4.0554308, lon: 9.7189118 }, // OSM way/301198913
        "Stade de Yapaki": { lat: 4.1229772, lon: 9.5885448 },
        "stade Diboma pk11": { lat: 4.050713, lon: 9.7764362 },
        "Stade Mbappé Léppé": { lat: 4.0443215, lon: 9.6938795 }, // OSM way/300713721
        "Stade Municipal de NGODI": { lat: 4.0463979, lon: 9.7050994 },
        "Stade Pierre Dominique": { lat: 4.0521623, lon: 9.7702824 },
        "Stade Sonel": { lat: 4.0101145, lon: 9.768047 },
        "Tennis": { lat: 4.0267833, lon: 9.6910669 },
        "terrain de Basket Ucac-Icam": { lat: 3.9693079, lon: 9.7915382 },
        "Terrain de football": { lat: 4.1360441, lon: 9.5923341 },
        "Terrain de football Ucac-Icam": { lat: 3.9691386, lon: 9.7919633 },
// --- SÉCURITÉ ET JUSTICE (38 lieux) ---
        "Bataillon Akwa Nord": { lat: 4.0982810, lon: 9.7441715 }, // OSM way/300147734
        "Bataillon Blindé de Reconnaissance": { lat: 4.0383773, lon: 9.7280309 },
        "Brigade territoriale de Gendarmerie": { lat: 4.0704809, lon: 9.6867136 },
        "Camp de Gendarmerie de Mboppi": { lat: 4.0443441, lon: 9.7172414 },
        "Camp Militaire": { lat: 4.0322562, lon: 9.6851638 },
        "Camp Militaire de Mbanga Bakoko": { lat: 4.00299, lon: 9.8020503 },
        "Caserne de Ngodi": { lat: 4.0469613, lon: 9.7058919 },
        "Comissariat du 4éme": { lat: 4.0605041, lon: 9.7037739 }, // OSM way/299606534
        "Commecarait Mambanda": { lat: 4.0688199, lon: 9.6578963 }, // OSM way/298435609
        "Commissarait centre Numero 2 de la ville de Douala": { lat: 4.0589973, lon: 9.7271956 }, // OSM node/4419001707
        "Commissariat 13ème": { lat: 4.0712012, lon: 9.7920337 }, // OSM way/300469242
        "Commissariat Central 4": { lat: 4.0829521, lon: 9.7775362 }, // OSM node/4389097684
        "Commissariat Central Douala IV": { lat: 4.0706506, lon: 9.6860973 }, // OSM way/299538497
        "Commissariat de Sécurité Publique": { lat: 4.0967661, lon: 9.6484449 }, // OSM node/4443408452
        "Commissariat du 12e": { lat: 4.0994252, lon: 9.7412940 }, // OSM way/300095483
        "Commissariat du 15e Arrondissement": { lat: 4.1038378, lon: 9.6176840 }, // OSM node/4523743601
        "Commissariat du 8eme": { lat: 4.0281153, lon: 9.7355045 }, // OSM way/299940362
        "Commissariat du 9éme": { lat: 4.0654406, lon: 9.7144122 }, // OSM way/299701895
        "Gendamerie": { lat: 4.0671142, lon: 9.7029592 }, // OSM node/4476966001
        "Gendarmerie": { lat: 4.0703982, lon: 9.6869396 }, // OSM way/299550827
        "Gendarmerie de Bépanda": { lat: 4.0703730, lon: 9.7241353 }, // OSM node/8148524220
        "Gendarmerie de bonaberie": { lat: 4.0752413, lon: 9.6748077 }, // OSM way/299451898
        "Gendarmerie Nationale Bojongo": { lat: 4.0981077, lon: 9.6243308 }, // OSM way/448338086
        "Gendarmerie Nationale Bonendale": { lat: 4.1111966, lon: 9.6433675 }, // OSM way/298317348
        "Gendarmerie nationale- Compagnie de bonaberie": { lat: 4.0754138, lon: 9.6742311 }, // OSM node/7713477687
        "Génie Militaire": { lat: 4.0463942, lon: 9.7832718 },
        "Groupement Mobile d’Intervention N°2": { lat: 4.0406646, lon: 9.6847372 }, // OSM node/4537782550
        "Manoka prison": { lat: 3.8630977, lon: 9.612442 },
        "Monument Militaire": { lat: 4.0163489, lon: 9.6984440 }, // OSM node/4191970522
        "Peloton routier motorisé": { lat: 4.0705778, lon: 9.6866653 }, // OSM way/299547697
        "Place Armée de l'Air": { lat: 4.0167536, lon: 9.7067233 }, // OSM node/3048151563
        "Prison centrale de New Bell": { lat: 4.0350288, lon: 9.7071698 },
        "Rond point Palais de justice Ndokoti": { lat: 4.0461176, lon: 9.7445738 }, // OSM node/4416224616
        "Rondpoint Petit-Pays": { lat: 4.0791416, lon: 9.749239 },
        "Tribunal de Première Instance": { lat: 4.0392577, lon: 9.6829511 }, // OSM way/299537757
        "Tribunal de Première Instance Douala-Bonabéri": { lat: 4.0705560, lon: 9.6834582 }, // OSM node/2608217368
        "Tribunal de Première Instance Ndokoti": { lat: 4.0458862, lon: 9.7441978 }, // OSM node/4510856630
        "Tribunal Militaire": { lat: 4.0343100, lon: 9.6869899 }, // OSM way/299540491
// --- ENTREPRISES, SIÈGES ET ORGANISMES (60 lieux) ---
       "Allianz Direction Générale": { lat: 4.0376085, lon: 9.6879923 },
"Douanes": { lat: 4.0497104, lon: 9.6896516 },
"Office national des zones franche industrielles": { lat: 4.0304469, lon: 9.6888166 },
"FNE": { lat: 4.0320322, lon: 9.6869341 },
"CAMTEL - secteur Kotto/Makepe": { lat: 4.0827811, lon: 9.7463869 },
"CAMTEL - secteur Bonabéri/Bonendale": { lat: 4.0965874, lon: 9.6539069 },
"CNPS - secteur Bonabéri/Bonendale": { lat: 4.0894911, lon: 9.6630502 },
"CNPS - secteur nord-est de Douala": { lat: 4.0899626, lon: 9.7356535 },
"Ex -Direction Générale SOCAPALM": { lat: 4.1604997, lon: 9.5806036 },
        "A.C.M.S Company": { lat: 4.0480072, lon: 9.7221447 },
        "AIESEC Kamerun": { lat: 4.0567248, lon: 9.7117159 },
        "AKIVAS": { lat: 4.0833464, lon: 9.756309 },
        "Amicale Chine Cameroun": { lat: 4.0460126, lon: 9.6990617 },
        "Bureau JPS": { lat: 4.0532426, lon: 9.7049789 },
        "Bureau Veritas": { lat: 4.0283207, lon: 9.6780016 },
        "C.D.E SNEC Ndokoti": { lat: 4.0447502, lon: 9.7404536 },
        "C.T.T.I Company": { lat: 4.0460767, lon: 9.7341446 },
        "CAMTEL": { lat: 4.0452335, lon: 9.6939892 },
        "Camusat": { lat: 4.0327407, lon: 9.6923363 },
        "CDE": { lat: 4.0881944, lon: 9.663202 },
        "Chelcom cameroun SA": { lat: 4.0452485, lon: 9.7485191 },
        "Cocimecam": { lat: 4.0595371, lon: 9.7108057 },
        "CRTV du Littoral": { lat: 4.0386824, lon: 9.6873965 },
        "DHL": { lat: 4.0426571, lon: 9.689347 },
        "Direction Générale CLGG": { lat: 4.0449819, lon: 9.6850628 },
        "Direction Générale CNCC": { lat: 4.0444351, lon: 9.6851379 },
        "ENTREE CPRFO FOUNDATION NGOWI EMMANUEL": { lat: 4.0791829, lon: 9.7908540 }, // OSM node/4394185965
        "ENTREE IMEUBLE LEADER": { lat: 4.0737248, lon: 9.7925967 }, // OSM node/4394185985
        "EPITECH SARL": { lat: 4.0841492, lon: 9.7495978 },
        "Ernst & Young": { lat: 4.0551586, lon: 9.6990636 },
        "ERTC": { lat: 4.0528393, lon: 9.699772 },
        "FNC consulting": { lat: 4.1327976, lon: 9.8242599 },
        "Fonds National de l'Emploi": { lat: 4.0457138, lon: 9.751252 },
        "FRANCH SASU": { lat: 4.1274637, lon: 9.589676 },
        "Groupe Fadil": { lat: 4.0365767, lon: 9.7403754 },
        "L4G ASSET MANAGEMENT": { lat: 4.0535105, lon: 9.6993444 },
        "Labo d'étude et de contrôle de travaux public": { lat: 4.0591772, lon: 9.7834636 },
        "LEC": { lat: 4.0536224, lon: 9.7040402 },
        "lost & found": { lat: 4.0534937, lon: 9.7013577 },
        "L² Soluzioni": { lat: 4.0229195, lon: 9.7455627 },
        "Maison blanche": { lat: 4.0686087, lon: 9.7224019 },
        "MDC Matelas": { lat: 4.0950632, lon: 9.7311441 },
        "MITCAM S.A": { lat: 4.0604242, lon: 9.6998271 },
        "MTN": { lat: 4.0560613, lon: 9.6999118 }, // OSM way/299611468
        "MTN Cameroun": { lat: 4.0208855, lon: 9.7364597 }, // OSM way/300011685
        "MyMedia Prime TV": { lat: 4.1011193, lon: 9.7514698 },
        "Orca": { lat: 4.0206857, lon: 9.6941025 },
        "Ozana Express": { lat: 4.0354945, lon: 9.7634119 },
        "Peuple Uni pour la Rénovation Sociale PURS": { lat: 4.0764802, lon: 9.6729043 },
        "PLATEAUX JOSS": { lat: 4.0462322, lon: 9.6868480 }, // OSM way/299550206
        "QUANTUM A&A SARL": { lat: 4.0485662, lon: 9.700961 },
        "Quifeurou": { lat: 4.0201134, lon: 9.7223801 },
        "Radio Solution": { lat: 4.0536766, lon: 9.7056539 }, // OSM node/4402478168
        "SACACAR": { lat: 4.0398097, lon: 9.7352614 },
        "Sagemcom": { lat: 4.0564881, lon: 9.698881 },
        "Sano": { lat: 4.0376192, lon: 9.7496283 },
        "SCDP Cameroon": { lat: 4.0482783, lon: 9.7179626 },
        "SEBC": { lat: 4.037399, lon: 9.6888095 },
        "SIMS INTERNATIONAL": { lat: 4.0555741, lon: 9.7038031 },
        "Société Financière Internationale (SFI)": { lat: 4.0382572, lon: 9.6881033 },
        "Societé Quiffeurou ndokoti": { lat: 4.0438535, lon: 9.7416939 },
        "SOCINT Sarl": { lat: 4.044535, lon: 9.7367148 },
        "Sonam": { lat: 4.0464144, lon: 9.6934779 },
        "STIcomm": { lat: 4.0190825, lon: 9.701501 },
        "Studio photo vidéo": { lat: 4.0814892, lon: 9.6507131 },
        "TMP": { lat: 4.0602897, lon: 9.7836852 },
        "TRADEX S.A.": { lat: 4.0523202, lon: 9.6953981 },
        "Worldwide Express Services": { lat: 4.0383756, lon: 9.6874948 },
        "YOOMEE": { lat: 4.0431855, lon: 9.6890277 }, // OSM way/299537166
// --- ENTREPRISES, SIÈGES ET ORGANISMES — BANQUES ET SERVICES FINANCIERS (84 lieux) ---
        "1sssz": { lat: 3.9886112, lon: 9.8053177 }, // OSM node/9967147617
        "ACEP": { lat: 4.0473561, lon: 9.6937153 },
        "ACEP Cameroun": { lat: 4.0726338, lon: 9.6788739 },
        "ACEP Cameroun S.A": { lat: 4.0102482, lon: 9.7346777 },
        "Advans Cameroon Akwa": { lat: 4.0504136, lon: 9.7020039 },
        "AFG Bank (Agence de Yassa)": { lat: 3.9992089, lon: 9.8032362 },
        "AFG BANK (agence siège)": { lat: 4.0517857, lon: 9.696633 },
        "Africa Golden Bank": { lat: 4.0426693, lon: 9.6895964 },
        "Afriland First Bank Akwa Millenium": { lat: 4.0455337, lon: 9.6995546 }, // OSM way/410237695
        "Afriland First Bank Ndokoti": { lat: 4.0435764, lon: 9.7427221 }, // OSM way/300109303
        "Agence Bgfi Logpom": { lat: 4.0864063, lon: 9.7625653 }, // OSM node/11290658469
        "Assurance building": { lat: 4.0592897, lon: 9.7258913 }, // OSM node/4419001709
        "Atlantique Epargne": { lat: 4.0712197, lon: 9.6825772 },
        "Banque Atlantique": { lat: 4.0868698, lon: 9.735682 },
        "Banque Atlantique agence de Bonanjo": { lat: 4.0432125, lon: 9.6893614 },
        "Banque Camerounaise des Petites et Moyennes Entreprises": { lat: 4.047518, lon: 9.6937463 },
        "BEAC": { lat: 4.0399737, lon: 9.6868542 },
        "BGFI": { lat: 4.0464156, lon: 9.6934331 }, // OSM node/13153101299
        "BGFI BANK": { lat: 4.0359466, lon: 9.6873631 }, // OSM node/7038513185
        "BGFI Bank Direction Générale": { lat: 4.0355146, lon: 9.6868824 }, // OSM way/299537822
        "BGFI Banque": { lat: 4.0232834, lon: 9.7011278 }, // OSM way/776478544
        "BICEC Akwa": { lat: 4.0552509, lon: 9.6989966 }, // OSM node/4522319943
        "BICEC Bali": { lat: 4.0363593, lon: 9.6935734 }, // OSM node/4525298988
        "BICEC Direction Générale": { lat: 4.0379160, lon: 9.6875499 }, // OSM way/410223392
        "BICEC Ndokoti": { lat: 4.0447731, lon: 9.7461382 }, // OSM way/300147446
        "Caisse mobile money": { lat: 4.0646033, lon: 9.7076299 },
        "CAMEC": { lat: 4.1051057, lon: 9.615488 },
        "CCA Babacam": { lat: 4.0469272, lon: 9.6970808 }, // OSM way/299610225
        "CCA BANK BONANJO": { lat: 4.0445481, lon: 9.6869566 }, // OSM node/7791072493
        "CCA Direction secteur Littoral": { lat: 4.0481108, lon: 9.6937617 }, // OSM node/4523351569
        "CCC Bank": { lat: 4.0936302, lon: 9.6578046 },
        "CCF": { lat: 4.0538372, lon: 9.7049566 },
        "CCPC Finance": { lat: 4.0549285, lon: 9.6987764 },
        "CEC-PROM Dla COOP-CA": { lat: 4.0561175, lon: 9.7036356 },
        "Comeci": { lat: 4.0450168, lon: 9.6981374 },
        "COMECI Bank": { lat: 4.0087225, lon: 9.7433783 },
        "COMECI PK 14": { lat: 4.0790398, lon: 9.7932018 },
        "Comeci S.A.": { lat: 4.0249411, lon: 9.7353745 },
        "Community Credit Company": { lat: 4.0523451, lon: 9.7041102 },
        "Crédit Foncier": { lat: 4.0436359, lon: 9.6847741 },
        "Douala Stock Exchange": { lat: 4.0539802, lon: 9.6983166 },
        "Emi Money Nyalla": { lat: 4.033426, lon: 9.7852723 },
        "Express Exchange Nyalla": { lat: 4.0329416, lon: 9.787647 },
        "Express Exchange PK 14": { lat: 4.0787599, lon: 9.7932774 },
        "Express Exchange pk10": { lat: 4.0498237, lon: 9.7746932 },
        "Express Union": { lat: 4.0438491, lon: 9.7015997 },
        "Express Union (village song-makop)": { lat: 4.0111983, lon: 9.7349022 }, // OSM node/4413468048
        "Express Union Finances Bonambappe": { lat: 4.0755688, lon: 9.6738052 }, // OSM node/7713479985
        "Express Union Finances Bonassama": { lat: 4.0708608, lon: 9.6827420 }, // OSM node/7713316841
        "Express Union la Paix": { lat: 4.0658790, lon: 9.7293679 }, // OSM way/299885754
        "Express Union Mambanda 1": { lat: 4.0711026, lon: 9.6656438 }, // OSM node/4440836016
        "Express Union Mambanda 2": { lat: 4.0689299, lon: 9.6595252 }, // OSM way/298443307
        "Express Union Ndogbati": { lat: 4.0486437, lon: 9.7228314 }, // OSM node/4420372047
        "Express Union Ndokoti 2": { lat: 4.0443075, lon: 9.7401172 }, // OSM node/4420373089
        "Express Union Nyalla Pariso": { lat: 4.0247435, lon: 9.7926602 }, // OSM node/4447581356
        "Express Union Omnisport 1": { lat: 4.0496603, lon: 9.7199519 }, // OSM way/299768637
        "Express Union Pk10": { lat: 4.0496827, lon: 9.7735541 }, // OSM way/300434295
        "Express Union pk12": { lat: 4.0633088, lon: 9.7865029 }, // OSM node/4413360080
        "Express Union pk8": { lat: 4.0465817, lon: 9.7565032 }, // OSM node/4413430494
        "Express Union SIC Cacoa": { lat: 4.0569538, lon: 9.7304210 }, // OSM node/4418786096
        "Financial House S.A.": { lat: 4.0494294, lon: 9.6950776 },
        "First Trust": { lat: 4.0635121, lon: 9.7071941 },
        "First Trust Bank Ndokoti": { lat: 4.0448949, lon: 9.7439703 },
        "General Bank of Cameroon": { lat: 4.0424072, lon: 9.6879562 },
        "General Bank of Cameroon Akwa": { lat: 4.0521832, lon: 9.6968915 },
        "Immeuble EB-Accion Bank": { lat: 4.0086899, lon: 9.7487371 },
        "mobile money": { lat: 4.0322352, lon: 9.7891380 }, // OSM node/4447581365
        "MTN Mobile Money point": { lat: 4.0442885, lon: 9.7450635 },
        "MUFFA CAMEROUN": { lat: 4.0723814, lon: 9.6793548 },
        "NFC Bank": { lat: 4.0885701, lon: 9.7360697 },
        "NFS": { lat: 4.0412146, lon: 9.6868367 },
        "Ntamccul": { lat: 4.0429696, lon: 9.713194 },
        "RECE FINANCES": { lat: 4.0449741, lon: 9.6865082 }, // OSM way/299537375
        "Samaritan Insurance Ndokoti": { lat: 4.0453376, lon: 9.7373451 },
        "Société Générale Denver": { lat: 4.0942326, lon: 9.7364743 }, // OSM way/456135973
        "Société Générale du Cameroun": { lat: 4.0375891, lon: 9.7236939 }, // OSM node/13171687245
        "Standard Chartered": { lat: 4.0520678, lon: 9.6963313 }, // OSM node/4523557426
        "UBC Bank": { lat: 4.043751, lon: 9.7424936 },
        "Union Bank of Cameroon Plc": { lat: 4.0087353, lon: 9.7433339 }, // OSM node/13256665302
        "United crédit": { lat: 4.0463811, lon: 9.7158949 },
        "WAFACASH BONABERI": { lat: 4.072855, lon: 9.6788899 },
        "Westem Union Cité Cicam": { lat: 4.0521535, lon: 9.7377314 },
        "Western Union": { lat: 4.0614233, lon: 9.7130109 },
        "western Union 1": { lat: 4.0842953, lon: 9.7947233 }, // OSM node/11350139870

    }
};
