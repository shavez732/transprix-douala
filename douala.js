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
    lieux: {
        // --- ADMINISTRATIONS ET INSTITUTIONS ---
        // --- BANQUES ET SERVICES FINANCIERS ---
        "General Bank of Cameroon Akwa": { lat: 4.0521832, lon: 9.6968915 },
        "CCF": { lat: 4.0538372, lon: 9.7049566 },
        "MTN Mobile Money point": { lat: 4.0442885, lon: 9.7450635 },
        "Express Exchange pk10": { lat: 4.0498237, lon: 9.7746932 },
        "COMECI Bank": { lat: 4.0087225, lon: 9.7433783 },
        "Immeuble EB-Accion Bank": { lat: 4.0086899, lon: 9.7487371 },
        "Emi Money Nyalla": { lat: 4.033426, lon: 9.7852723 },
        "Express Exchange Nyalla": { lat: 4.0329416, lon: 9.787647 },
        "First Trust Bank Ndokoti": { lat: 4.0448949, lon: 9.7439703 },
        "Westem Union Cité Cicam": { lat: 4.0521535, lon: 9.7377314 },
        "UBC Bank": { lat: 4.043751, lon: 9.7424936 },
        "Western Union": { lat: 4.0614233, lon: 9.7130109 },
        "CCPC Finance": { lat: 4.0549285, lon: 9.6987764 },
        "First Trust": { lat: 4.0635121, lon: 9.7071941 },
        "ACEP": { lat: 4.0473561, lon: 9.6937153 },
        "CCC Bank": { lat: 4.0936302, lon: 9.6578046 },
        "BEAC": { lat: 4.0399737, lon: 9.6868542 },
        "MUFFA CAMEROUN": { lat: 4.0723814, lon: 9.6793548 },
        "WAFACASH BONABERI": { lat: 4.072855, lon: 9.6788899 },
        "United crédit": { lat: 4.0463811, lon: 9.7158949 },
        "AFG Bank (Agence de Yassa)": { lat: 3.9992089, lon: 9.8032362 },
        "NFC Bank": { lat: 4.0885701, lon: 9.7360697 },
        "Banque Atlantique": { lat: 4.0868698, lon: 9.735682 },
        "Africa Golden Bank": { lat: 4.0426693, lon: 9.6895964 },
        "Ntamccul": { lat: 4.0429696, lon: 9.713194 },
        "Atlantique Epargne": { lat: 4.0712197, lon: 9.6825772 },
        "NFS": { lat: 4.0412146, lon: 9.6868367 },
        "ACEP Cameroun": { lat: 4.0726338, lon: 9.6788739 },
        "Crédit Foncier": { lat: 4.0436359, lon: 9.6847741 },
        "Caisse mobile money": { lat: 4.0646033, lon: 9.7076299 },
        "COMECI PK 14": { lat: 4.0790398, lon: 9.7932018 },
        "Express Exchange PK 14": { lat: 4.0787599, lon: 9.7932774 },
        "ACEP Cameroun S.A": { lat: 4.0102482, lon: 9.7346777 },
        "CAMEC": { lat: 4.1051057, lon: 9.615488 },
        "Comeci S.A.": { lat: 4.0249411, lon: 9.7353745 },
        "Advans Cameroon Akwa": { lat: 4.0504136, lon: 9.7020039 },
        "Banque Camerounaise des Petites et Moyennes Entreprises": { lat: 4.047518, lon: 9.6937463 },
        "Y.M Transit": { lat: 4.0463781, lon: 9.699356 },
        "CEC-PROM Dla COOP-CA": { lat: 4.0561175, lon: 9.7036356 },
        "Douala Stock Exchange": { lat: 4.0539802, lon: 9.6983166 },
        "General Bank of Cameroon": { lat: 4.0424072, lon: 9.6879562 },
        "Financial House S.A.": { lat: 4.0494294, lon: 9.6950776 },
        "AFG BANK (agence siège)": { lat: 4.0517857, lon: 9.696633 },
        "Comeci": { lat: 4.0450168, lon: 9.6981374 },
        "Community Credit Company": { lat: 4.0523451, lon: 9.7041102 },
        "Banque Atlantique agence de Bonanjo": { lat: 4.0432125, lon: 9.6893614 },
        // --- BARS ET VIE NOCTURNE ---
        "ZION LUV": { lat: 4.050267, lon: 9.6972159 },
        "Mermo": { lat: 4.091404, lon: 9.746391 },
        "OPIUM LOUNGE": { lat: 4.0922837, lon: 9.7414417 },
        "SUN CITY": { lat: 4.0738794, lon: 9.6837805 },
        "Ritz Regal": { lat: 4.0876687, lon: 9.7380896 },
        "Gabon Bar": { lat: 4.0813769, lon: 9.6590805 },
        // --- CIMETIÈRES ET LIEUX FUNÉRAIRES ---
        "Cimetière de Deido": { lat: 4.0634296, lon: 9.7154996 },
        "Cimetière de Ngodi": { lat: 4.0479788, lon: 9.7071166 },
        "Cimetière Municipal": { lat: 4.0436146, lon: 9.69327 },
        "Cimetière d'Akwa Nord": { lat: 4.0767022, lon: 9.7185814 },
        "Cimetière de Bomono Baguegue 1": { lat: 4.1407346, lon: 9.5906174 },
        "Cimetière de Bomono ba-gedou": { lat: 4.1586517, lon: 9.6124933 },
        "Cimetière de Beach": { lat: 4.1552526, lon: 9.6627907 },
        "Cimetière Bojongo": { lat: 4.0882207, lon: 9.6207552 },
        "Cimetière de Ndokoti": { lat: 4.0460255, lon: 9.7362588 },
        "Cimetière de New Bell": { lat: 4.030329, lon: 9.6981876 },
        "Cimetière de Mabanda": { lat: 4.0733941, lon: 9.6710387 },
        "Cimetière de Bonendale": { lat: 4.117332, lon: 9.6516556 },
        "Cimetière de Ndogsimbi": { lat: 4.041088, lon: 9.7350544 },
        "Cimetière Logbessou": { lat: 4.0817853, lon: 9.7815737 },
        "Cimetière du Bois des Singes": { lat: 4.0076567, lon: 9.7113679 },
        "ESSANGUI Hélène": { lat: 4.0931279, lon: 9.7598601 },
        // --- COMMERCES ET MARCHÉS ---
        "Melvin plot": { lat: 4.0312312, lon: 9.8090197 },
        "Zepol": { lat: 4.0528754, lon: 9.697459 },
        "Zapror": { lat: 4.0926738, lon: 9.7504361 },
        "La Croissanterie": { lat: 4.0254189, lon: 9.69727 },
        "Bonlangerie Belavie Agence de Nyalla": { lat: 4.032901, lon: 9.7877665 },
        "Boulangerie Mado": { lat: 4.0583294, lon: 9.7274538 },
        "boulangerie jeska": { lat: 4.087705, lon: 9.6462121 },
        "Boulangerie St Joseph": { lat: 3.99997, lon: 9.7645631 },
        "Boulangerie Ndogpassi 3": { lat: 3.9987391, lon: 9.7647887 },
        "COAF": { lat: 4.0602507, lon: 9.7126076 },
        "Boulangerie Meno": { lat: 4.0636057, lon: 9.7072156 },
        "Boulangerie Zepol": { lat: 4.0546369, lon: 9.6978848 },
        "Sorepco": { lat: 4.0506538, lon: 9.7020702 },
        "Fleur de Sel": { lat: 4.0287846, lon: 9.6969981 },
        "Boulangerie de la Gare": { lat: 4.0957439, lon: 9.6508625 },
        "street beignets": { lat: 4.0421123, lon: 9.6946394 },
        "Brioche Dorée": { lat: 4.0962371, lon: 9.7358002 },
        "Asobo bakery 1": { lat: 4.0993405, lon: 9.6398035 },
        "Biscuit line Mboppi": { lat: 4.0467496, lon: 9.7150465 },
        "Juice Place Mboppi": { lat: 4.0457852, lon: 9.7148775 },
        "Ako's": { lat: 4.1091313, lon: 9.6221161 },
        "Das market": { lat: 4.0683681, lon: 9.7221214 },
        "Boulangerie Saker PK 10": { lat: 4.0484975, lon: 9.7717039 },
        "Barack": { lat: 4.0370087, lon: 9.7257172 },
        "Boulangerie Rico": { lat: 4.0711381, lon: 9.6688615 },
        "Boulangerie Patisserie Exclusive Mambanda": { lat: 4.0712292, lon: 9.668571 },
        "Boulangerie Lycee": { lat: 4.0850705, lon: 9.6670782 },
        "GLACIER DOUCEUR BIO": { lat: 4.0538593, lon: 9.6937328 },
        "Boulangerie d'Akwa": { lat: 4.0428146, lon: 9.7082416 },
        "Complexe Santa Lucia": { lat: 4.0498891, lon: 9.733371 },
        "Alimentation Pako": { lat: 4.1001253, lon: 9.7503584 },
        "La Baguette Française": { lat: 4.0855068, lon: 9.7571112 },
        "Boulangerie Pâtisserie de Malangue": { lat: 4.0652002, lon: 9.7609194 },
        "Alimentation de la Pirogue": { lat: 4.1151761, lon: 9.5772534 },
        "Mini Marche chez MADO": { lat: 4.0903583, lon: 9.5830152 },
        "Le Bazar de Babenga": { lat: 4.1127577, lon: 9.5765786 },
        "FABRIQUE DE PAIN": { lat: 4.0932854, lon: 9.6405623 },
        "Bonus": { lat: 4.0443004, lon: 9.7430116 },
        "Saker Bali": { lat: 4.0360656, lon: 9.6950751 },
        "LES DELICES": { lat: 4.0530367, lon: 9.6950379 },
        "World's Cars Industry": { lat: 4.0267905, lon: 9.7206744 },
        "CAMTEL head office": { lat: 4.0610493, lon: 9.7270706 },
        "Orange": { lat: 4.055875, lon: 9.6988768 },
        "Moulin de France": { lat: 4.0490689, lon: 9.6944263 },
        "Boulangerie Patricia": { lat: 4.0812075, lon: 9.7197619 },
        "Boulangerie Saker Akwa": { lat: 4.0476881, lon: 9.7002531 },
        "Boulangerie Belavie Ndokoti": { lat: 4.0449561, lon: 9.7505908 },
        "MULTI-SERVICES SARL": { lat: 4.0826203, lon: 9.7456059 },
        "marché ancien 3 eme level 0": { lat: 4.040983, lon: 9.701491 },
        "Village Artisanal Régional de Douala": { lat: 3.9919316, lon: 9.7976294 },
        // --- ENTREPRISES ET ORGANISATIONS ---
        "Alpicam - Grumcam": { lat: 4.066385, lon: 9.6523878 },
        "MITCAM S.A": { lat: 4.0604242, lon: 9.6998271 },
        "Labo d'étude et de contrôle de travaux public": { lat: 4.0591772, lon: 9.7834636 },
        "Sorepco S.A - agence de Ndoppassi 3": { lat: 4.0084216, lon: 9.7460029 },
        "COGENI Agence Village": { lat: 4.0054009, lon: 9.7542687 },
        "SIC CACAO": { lat: 4.0569862, lon: 9.7296056 },
        "SCDP Cameroon": { lat: 4.0482783, lon: 9.7179626 },
        "SOCINT Sarl": { lat: 4.044535, lon: 9.7367148 },
        "Samaritan Insurance Ndokoti": { lat: 4.0453376, lon: 9.7373451 },
        "Cocimecam": { lat: 4.0595371, lon: 9.7108057 },
        "Ernst & Young": { lat: 4.0551586, lon: 9.6990636 },
        "Amicale Chine Cameroun": { lat: 4.0460126, lon: 9.6990617 },
        "Sonam": { lat: 4.0464144, lon: 9.6934779 },
        "Bureau JPS": { lat: 4.0532426, lon: 9.7049789 },
        "SIMS INTERNATIONAL": { lat: 4.0555741, lon: 9.7038031 },
        "Worldwide Express Services": { lat: 4.0383756, lon: 9.6874948 },
        "Guichet Unique des opérations du Commerce Extérieur": { lat: 4.0451132, lon: 9.6853192 },
        "Direction Générale Port Autonome de Douala": { lat: 4.0446619, lon: 9.6847785 },
        "Direction Générale CLGG": { lat: 4.0449819, lon: 9.6850628 },
        "Direction Générale CNCC": { lat: 4.0444351, lon: 9.6851379 },
        "ERTC": { lat: 4.0528393, lon: 9.699772 },
        "Camusat": { lat: 4.0327407, lon: 9.6923363 },
        "ISAS (Industrial Solutions & Automation Services)": { lat: 4.0727156, lon: 9.6744726 },
        "MDC Matelas": { lat: 4.0950632, lon: 9.7311441 },
        "MyMedia Prime TV": { lat: 4.1011193, lon: 9.7514698 },
        "Société Financière Internationale (SFI)": { lat: 4.0382572, lon: 9.6881033 },
        "AKIVAS": { lat: 4.0833464, lon: 9.756309 },
        "Peuple Uni pour la Rénovation Sociale PURS": { lat: 4.0764802, lon: 9.6729043 },
        "Maison blanche": { lat: 4.0686087, lon: 9.7224019 },
        "Camwater agence de Deido": { lat: 4.0660522, lon: 9.7160113 },
        "QUANTUM A&A SARL": { lat: 4.0485662, lon: 9.700961 },
        "STIcomm": { lat: 4.0190825, lon: 9.701501 },
        "Sagemcom": { lat: 4.0564881, lon: 9.698881 },
        "LEC": { lat: 4.0536224, lon: 9.7040402 },
        "FRANCH SASU": { lat: 4.1274637, lon: 9.589676 },
        "EPITECH SARL": { lat: 4.0841492, lon: 9.7495978 },
        "Ozana Express": { lat: 4.0354945, lon: 9.7634119 },
        "Quifeurou": { lat: 4.0201134, lon: 9.7223801 },
        "TEXPPO - Bonamoussadi - Carrefour Maçon": { lat: 4.0864987, lon: 9.7409326 },
        "Orca": { lat: 4.0206857, lon: 9.6941025 },
        "CDE": { lat: 4.0881944, lon: 9.663202 },
        "CRTV du Littoral": { lat: 4.0386824, lon: 9.6873965 },
        "CAMTEL": { lat: 4.0452335, lon: 9.6939892 },
        "TRADEX S.A.": { lat: 4.0523202, lon: 9.6953981 },
        "DHL": { lat: 4.0426571, lon: 9.689347 },
        "SEBC": { lat: 4.037399, lon: 9.6888095 },
        "Bureau Veritas": { lat: 4.0283207, lon: 9.6780016 },
        "lost & found": { lat: 4.0534937, lon: 9.7013577 },
        "Afrique Construction Sarl": { lat: 4.0472133, lon: 9.7212543 },
        "A.C.M.S Company": { lat: 4.0480072, lon: 9.7221447 },
        "Institut Panafricain pour le Développement": { lat: 4.0418972, lon: 9.7322845 },
        "SACACAR": { lat: 4.0398097, lon: 9.7352614 },
        "agence ENEO": { lat: 4.0890738, lon: 9.741281 },
        "C.D.E SNEC Ndokoti": { lat: 4.0447502, lon: 9.7404536 },
        "Groupe Fadil": { lat: 4.0365767, lon: 9.7403754 },
        "Societé Quiffeurou ndokoti": { lat: 4.0438535, lon: 9.7416939 },
        "Fonds National de l'Emploi": { lat: 4.0457138, lon: 9.751252 },
        "Chelcom cameroun SA": { lat: 4.0452485, lon: 9.7485191 },
        "Sano": { lat: 4.0376192, lon: 9.7496283 },
        "TMP": { lat: 4.0602897, lon: 9.7836852 },
        "Tropik Industries": { lat: 4.0941742, lon: 9.6411323 },
        "C.T.T.I Company": { lat: 4.0460767, lon: 9.7341446 },
        "Cameroon Water Utilities Corporation (Camwater)": { lat: 4.031842, lon: 9.6903358 },
        "Camwater (Bâtiment Annexe)": { lat: 4.0318791, lon: 9.6907431 },
        "Camwater Batiment Annexe 2": { lat: 4.0320582, lon: 9.6905857 },
        "FNC consulting": { lat: 4.1327976, lon: 9.8242599 },
        // --- HÉBERGEMENT ---
        "Noubou Hôtel": { lat: 4.044552, lon: 9.7064791 },
        "ONOMO Hotel Douala": { lat: 4.0351821, lon: 9.6874276 },
        "K Hotel": { lat: 4.0423691, lon: 9.6885172 },
        "Faya Hotel": { lat: 4.0427526, lon: 9.7024621 },
        "Somatel": { lat: 4.0417846, lon: 9.6927692 },
        "Bano Palace": { lat: 4.0528405, lon: 9.7035664 },
        "Lewat Hotel": { lat: 4.0575222, lon: 9.7089965 },
        "Best Western Plus": { lat: 4.0191495, lon: 9.7196266 },
        // --- INDUSTRIE, ÉNERGIE ET INFRASTRUCTURES ---
        "Bloc Sonel": { lat: 4.0877517, lon: 9.7470551 },
        "Water tower Bonabéri": { lat: 4.0960528, lon: 9.654858 },
        "Logbaba": { lat: 4.0349921, lon: 9.761351 },
        // --- LIEUX DE CULTE ---
        "Presbyterian Church Bonabéri": { lat: 4.0799111, lon: 9.6662162 },
        "Eglise Catholique de Newtown": { lat: 4.0140157, lon: 9.727737 },
        "Eglise Catholique Pk 11": { lat: 4.0535107, lon: 9.7785844 },
        "Presbytarian Church Ndobo": { lat: 4.1037206, lon: 9.6371916 },
        "U.E.B.C Church Mambanda": { lat: 4.0716819, lon: 9.6662794 },
        "Catholic Church Sodiko": { lat: 4.0964202, lon: 9.6556876 },
        "Baptist Church Ndogpassi 3": { lat: 3.9985288, lon: 9.7657969 },
        "Eglise Catholique Boko": { lat: 3.9918563, lon: 9.7653201 },
        "Église Nyalla judce": { lat: 4.026384, lon: 9.7900196 },
        "Église Presbytérienne Ndobo": { lat: 4.105052, lon: 9.634703 },
        "Paroisse St Francois Xavier d'Oyack": { lat: 4.024932, lon: 9.7414068 },
        "Paroisse de New Bell 1": { lat: 4.0281189, lon: 9.711228 },
        "Chapelle Ucac-Icam": { lat: 3.9700741, lon: 9.7924033 },
        "Saint Paul de Nylon": { lat: 4.0405059, lon: 9.7260544 },
        "Église catholique ngwele": { lat: 4.0875285, lon: 9.6472339 },
        "Mosqué de Ndobo": { lat: 4.0999836, lon: 9.6437599 },
        "Baptist Church Ndobo": { lat: 4.101431, lon: 9.6342787 },
        "Full Gospel Mission Church de Mabanda St Richard qautier": { lat: 4.072151, lon: 9.6552616 },
        "The True Church of God Mambanda": { lat: 4.0696752, lon: 9.6635868 },
        "Chapelle St Archange Raphael Sodiko": { lat: 4.1158007, lon: 9.6640666 },
        "Ministere de L'autel familial de Priere Mambanda": { lat: 4.0721438, lon: 9.6671585 },
        "Eglise évangélique de Deido": { lat: 4.0652637, lon: 9.7074926 },
        "Paroisse Antioche Bonamoussadi": { lat: 4.0903287, lon: 9.7407462 },
        "Église Évangélique de Makepe": { lat: 4.0841317, lon: 9.7553325 },
        "Sainte Monique de Maképe": { lat: 4.0825083, lon: 9.7541168 },
        "Saint Simon De Kondi": { lat: 4.0473212, lon: 9.757636 },
        "Eglise Presbyterienne du Cameroon PK 8": { lat: 4.0465491, lon: 9.7588316 },
        "EPC Paroisse Manogla pk 10": { lat: 4.0506503, lon: 9.7752818 },
        "Eglise Catholique de Yato": { lat: 4.1513398, lon: 9.5583725 },
        "Mission Catholique de Bomono-ba-Jedou": { lat: 4.1575074, lon: 9.6111513 },
        "Eglise Evangélique du Cameroun Paroisse de Bwadibo": { lat: 4.1172971, lon: 9.5789567 },
        "Eglise Evangelique du Cameroun Bojongo": { lat: 4.0868942, lon: 9.6210081 },
        "Catholic Church Mambanda": { lat: 4.0679836, lon: 9.6578011 },
        "Eglise de Bonalembé": { lat: 4.0525911, lon: 9.6973146 },
        // --- QUARTIERS ET LOCALITÉS ---
        "Bwapé": { lat: 4.0270124, lon: 9.6223231 },
        "Bessengue": { lat: 4.0292338, lon: 9.7966293 },
        "Bilola": { lat: 3.8452648, lon: 9.8729872 },
        "Bolondo": { lat: 3.8060849, lon: 9.5607107 },
        "Buea I": { lat: 3.7502628, lon: 9.6613316 },
        "Dahomey": { lat: 3.8676952, lon: 9.621917 },
        "Japoma": { lat: 4.032334, lon: 9.8226875 },
        "Dongo I": { lat: 3.9197035, lon: 9.703812 },
        "Dongo II": { lat: 3.9223209, lon: 9.7144515 },
        "Epaka I": { lat: 3.7715898, lon: 9.6136854 },
        "Epaka II": { lat: 3.7762358, lon: 9.6117151 },
        "Epassi": { lat: 3.8309104, lon: 9.6939971 },
        "Mamiwater": { lat: 3.7719452, lon: 9.7236724 },
        "Mapa": { lat: 3.7994182, lon: 9.7143317 },
        "Mbambou": { lat: 3.7509606, lon: 9.8787905 },
        "Mbongo": { lat: 3.8661608, lon: 9.8654385 },
        "Missipi": { lat: 3.9457526, lon: 9.7421427 },
        "Moukouké II": { lat: 3.7541068, lon: 9.5929503 },
        "Moukouké I": { lat: 3.7571817, lon: 9.5910648 },
        "Ndoghégdjong": { lat: 3.7688823, lon: 9.8753305 },
        "Ngodi": { lat: 3.9852675, lon: 9.7888708 },
        "Nkondjok": { lat: 3.8876653, lon: 9.8700101 },
        "Number One Creek": { lat: 3.8504517, lon: 9.6466578 },
        "Number Two Creek": { lat: 3.8342709, lon: 9.6565471 },
        "Nyangadou": { lat: 3.8590843, lon: 9.6370212 },
        "Piti Dibamba": { lat: 3.9280507, lon: 9.8257251 },
        "Souélaba": { lat: 3.8108601, lon: 9.5581721 },
        "Village 3": { lat: 3.8598977, lon: 9.8682335 },
        "Village 4": { lat: 3.7812286, lon: 9.8773817 },
        "Village 5": { lat: 3.8563168, lon: 9.8542207 },
        "Village I": { lat: 3.8893894, lon: 9.852281 },
        "Yansoki": { lat: 3.9681898, lon: 9.7940657 },
        "Yassa Bakoko": { lat: 3.9905297, lon: 9.8056403 },
        "Youmé I": { lat: 3.779648, lon: 9.586567 },
        "Youmé II": { lat: 3.777263, lon: 9.5754368 },
        "Ba Djérou": { lat: 4.1562312, lon: 9.6226058 },
        "Babenga": { lat: 4.1069379, lon: 9.5759624 },
        "Bikoro": { lat: 3.9729089, lon: 9.6476968 },
        "Bwadibo": { lat: 4.0925155, lon: 9.5825891 },
        "Djouki": { lat: 4.1426565, lon: 9.6210464 },
        "Kombo": { lat: 4.0233407, lon: 9.5526016 },
        "Koo": { lat: 3.9758084, lon: 9.6338438 },
        "Matanda Massadi": { lat: 3.9416871, lon: 9.6460264 },
        "Moukala Tanda": { lat: 4.0075448, lon: 9.5791189 },
        "Lendi": { lat: 4.1247825, lon: 9.7753159 },
        "Massoumbou - Chantiers": { lat: 4.0816938, lon: 9.8743093 },
        "Massoumbou Carrefour": { lat: 4.1276214, lon: 9.830906 },
        "Ngoma": { lat: 4.1141899, lon: 9.7881364 },
        "Nkolmbong": { lat: 4.1106619, lon: 9.8387236 },
        "Bakoko": { lat: 4.1250375, lon: 9.588971 },
        "Bonagang": { lat: 4.0997421, lon: 9.737113 },
        "Bonamoussadi Village": { lat: 4.10023, lon: 9.737222 },
        "Bwang Beach": { lat: 3.9492589, lon: 9.8241041 },
        "Logbessou Pk.14": { lat: 4.078836, lon: 9.7937039 },
        "Mpandjo": { lat: 4.0963801, lon: 9.6717229 },
        "Ngodi Bakoko": { lat: 3.98577, lon: 9.785696 },
        "Yatika": { lat: 3.9773917, lon: 9.7947326 },
        "Békoko": { lat: 4.115293, lon: 9.5790371 },
        "Ba Mbengué 1": { lat: 4.1345599, lon: 9.5927088 },
        "Ba Mbengué 2": { lat: 4.1499, lon: 9.5892258 },
        "Bonadindé": { lat: 4.1482856, lon: 9.6287766 },
        "Bonambwasse": { lat: 4.1527436, lon: 9.6740245 },
        "Bonangando": { lat: 4.1525705, lon: 9.666984 },
        "Békouma": { lat: 4.1595021, lon: 9.5852339 },
        "Moudimapondji": { lat: 4.1564484, lon: 9.6615506 },
        "Moulanga": { lat: 4.1463824, lon: 9.5511514 },
        "Songué": { lat: 4.1489411, lon: 9.6808917 },
        "Yato": { lat: 4.1525543, lon: 9.5577216 },
        "Nkondjock": { lat: 4.0506082, lon: 9.8603431 },
        "Île Djebale": { lat: 4.1100726, lon: 9.7079824 },
        "Sissio": { lat: 3.8565688, lon: 9.7424054 },
        "Djébalé": { lat: 4.1083604, lon: 9.6993828 },
        "Nyanga Kombo": { lat: 3.9694834, lon: 9.6895391 },
        "Mokake": { lat: 3.9195332, lon: 9.7659498 },
        "Résidence A3 Maire de Dibombari": { lat: 4.1597575, lon: 9.6176506 },
        "Cité des agents de maitrise (SOCAPALM)": { lat: 4.1565255, lon: 9.5768973 },
        "Logements sociaux de Mbanga Bakoko": { lat: 4.0041046, lon: 9.7933473 },
        "Immeuble CHOUPO": { lat: 4.0264395, lon: 9.6994616 },
        "Résidences CHOUPO": { lat: 4.05155, lon: 9.701647 },
        "Île Manoka": { lat: 3.8062822, lon: 9.6454364 },
        // --- RESTAURATION ET ALIMENTATION ---
        "Saga Africa": { lat: 4.051136, lon: 9.6955559 },
        "L'Ovalie": { lat: 4.0289983, lon: 9.6971406 },
        "A la Broche": { lat: 4.0238494, lon: 9.6988448 },
        "Maison H coffee": { lat: 4.0268179, lon: 9.7002288 },
        "Clavio Akwa": { lat: 4.0510234, lon: 9.6971761 },
        "Pizza Hut": { lat: 4.0955646, lon: 9.7365701 },
        "Le Grilladin": { lat: 4.0211161, lon: 9.7009871 },
        "5 Fourchettes": { lat: 4.027549, lon: 9.7023198 },
        "Paul": { lat: 4.0425929, lon: 9.6874511 },
        "Bombay Masala": { lat: 4.0276804, lon: 9.6991812 },
        "Tchop et Yamo": { lat: 4.0909569, lon: 9.7413269 },
        "Le Fouquet": { lat: 4.0529966, lon: 9.6979441 },
        "chez Khadjidja": { lat: 4.0488696, lon: 9.6958072 },
        "The White House Akwa": { lat: 4.0534554, lon: 9.698836 },
        // --- SANTÉ ET ÉTABLISSEMENTS MÉDICAUX ---
        "Ancien hôpital général de Douala": { lat: 4.0407355, lon: 9.6844407 },
        // --- SÉCURITÉ ET JUSTICE ---
        "Caserne de Ngodi": { lat: 4.0469613, lon: 9.7058919 },
        "Prison centrale de New Bell": { lat: 4.0350288, lon: 9.7071698 },
        "Manoka prison": { lat: 3.8630977, lon: 9.612442 },
        // --- SERVICES ET ÉQUIPEMENTS ---
        "AIESEC Kamerun": { lat: 4.0567248, lon: 9.7117159 },
        "Studio photo vidéo": { lat: 4.0814892, lon: 9.6507131 },
        "Campus France Douala": { lat: 4.0515668, lon: 9.6964713 },
        "Ecole publique de Yassa": { lat: 3.9816456, lon: 9.8038694 },
        "Chefferie de Japoma": { lat: 4.0376962, lon: 9.8225886 },
        "L² Soluzioni": { lat: 4.0229195, lon: 9.7455627 },
        "Salle des Fêtes d'Akwa": { lat: 4.0505954, lon: 9.703036 },
        "Express Union": { lat: 4.0438491, lon: 9.7015997 },
        "Arène": { lat: 4.0944454, lon: 9.7360855 },
        "Douala Square": { lat: 4.0029008, lon: 9.7622248 },
        "Salle des Fête": { lat: 4.1163164, lon: 9.5773412 },
        "Douala Bercy": { lat: 4.050233, lon: 9.6974096 },
        // --- SITES MILITAIRES ---
        "Rondpoint Petit-Pays": { lat: 4.0791416, lon: 9.749239 },
        "Génie Militaire": { lat: 4.0463942, lon: 9.7832718 },
        "Brigade territoriale de Gendarmerie": { lat: 4.0704809, lon: 9.6867136 },
        "Camp Militaire de Mbanga Bakoko": { lat: 4.00299, lon: 9.8020503 },
        "Camp Militaire": { lat: 4.0322562, lon: 9.6851638 },
        "Bataillon Blindé de Reconnaissance": { lat: 4.0383773, lon: 9.7280309 },
        "Camp de Gendarmerie de Mboppi": { lat: 4.0443441, lon: 9.7172414 },
        // --- SPORTS ET LOISIRS ---
        "Piscine Planete - Djeka": { lat: 4.008209, lon: 9.8014023 },
        "terrain de Basket Ucac-Icam": { lat: 3.9693079, lon: 9.7915382 },
        "Piscine Ucac-Icam": { lat: 3.9708718, lon: 9.7910641 },
        "Bowling Lounge": { lat: 4.01717, lon: 9.7020998 },
        "Seamen's Mission swimming pool": { lat: 4.0483353, lon: 9.6915736 },
        "Club Hippique": { lat: 4.0076151, lon: 9.7023092 },
        "Stade Municipal de NGODI": { lat: 4.0463979, lon: 9.7050994 },
        "Stade Pierre Dominique": { lat: 4.0521623, lon: 9.7702824 },
        "Tennis": { lat: 4.0267833, lon: 9.6910669 },
        "Avenir Futur Pros": { lat: 4.0520522, lon: 9.7655796 },
        "Stade Bomono ba-gedou": { lat: 4.1547389, lon: 9.6153269 },
        "Stade de Yapaki": { lat: 4.1229772, lon: 9.5885448 },
        "Terrain de football": { lat: 4.1360441, lon: 9.5923341 },
        "Stade Sonel": { lat: 4.0101145, lon: 9.768047 },
        "stade Diboma pk11": { lat: 4.050713, lon: 9.7764362 },
        "Terrain de football Ucac-Icam": { lat: 3.9691386, lon: 9.7919633 },
        "Parc National de Douala-Edéa": { lat: 3.6217186, lon: 9.7349761 },
        // --- TRANSPORT ET INFRASTRUCTURES ---
        "Feric Voyage": { lat: 4.0716582, lon: 9.7267221 },
        "Général Voyage": { lat: 4.0716261, lon: 9.7264874 },
        "Avenir Voyage": { lat: 4.0569862, lon: 9.709004 },
        "Pacific Voyage": { lat: 4.0681007, lon: 9.7250758 },
        "Sénégal Airlines": { lat: 4.0432513, lon: 9.6883781 },
        "Brussels Airlines": { lat: 4.0431282, lon: 9.6884184 },
        "UAT compagnie Bonaberie": { lat: 4.0849554, lon: 9.6607576 },
        "Trans Universel Voyages": { lat: 4.056092, lon: 9.6988436 },
        "Jully Voyages": { lat: 4.0554959, lon: 9.6987475 },
        "Eminence Voyages": { lat: 4.0554342, lon: 9.6987084 },
        "JM Travels": { lat: 4.0494102, lon: 9.6968773 },
        "GÉNÉRAL EXPRESS": { lat: 4.0706674, lon: 9.7261552 },
        "Bansoua Grand ouest Express": { lat: 4.0085772, lon: 9.7488854 },
        "Kenya airways": { lat: 4.0435337, lon: 9.6883148 },
        "buca voyage Douala": { lat: 4.0352274, lon: 9.7147532 },
        "General Voyages": { lat: 4.0951584, lon: 9.6501222 },
        "CEIBA": { lat: 4.0481642, lon: 9.6965279 },
        "General express voyages Douala": { lat: 4.0421783, lon: 9.7155879 },
        "CAMAIRCO": { lat: 4.041679, lon: 9.6873837 },
        "RwandAir": { lat: 4.0432284, lon: 9.6887001 },
        "Princesse voyage": { lat: 4.0420385, lon: 9.7167836 },
        "Danye voyage": { lat: 4.0406844, lon: 9.7358937 },
        "Agence de voyage Papa Ngassi": { lat: 4.0641058, lon: 9.7168163 },
        "Global voyage": { lat: 4.0701161, lon: 9.7257005 },
        "BONABERIE GENERAL": { lat: 4.0951947, lon: 9.6500481 },
        "Mens Travels": { lat: 4.087986, lon: 9.7436016 },
        "Transcam Voyage": { lat: 4.042204, lon: 9.7089188 },
        "Finex": { lat: 4.0441316, lon: 9.7024718 },
        "Air France": { lat: 4.0413451, lon: 9.6888197 },
        "L4G ASSET MANAGEMENT": { lat: 4.0535105, lon: 9.6993444 },
        // --- ÉDUCATION ET FORMATION ---
        "Auto école Européene": { lat: 4.0362835, lon: 9.7512579 },
        "Auto eécole Flaubert Legrand Ndokoti": { lat: 4.0457459, lon: 9.734457 },
        "Auto école Saint-Cyr": { lat: 4.0480777, lon: 9.7705941 },
        "Auto-Ecole Pilote": { lat: 3.9997605, lon: 9.8030899 },
        "Auto-école Planète": { lat: 4.0733566, lon: 9.6777321 },
        "PLATUS Auto-école": { lat: 4.0710558, lon: 9.7142728 },
        // --- AUTRES LIEUX ET REPÈRES ---
        "Maison Olivia": { lat: 4.0803073, lon: 9.7243103 },
        "Home Pk12": { lat: 4.0638137, lon: 9.7887228 },
        // --- AJOUTS OVERPASS : ADMINISTRATIONS ET INSTITUTIONS (80 lieux) ---
        "Affaires Maritimes": { lat: 4.0422698, lon: 9.6855745 }, // OSM way/299547704 office=government
        "Agence DHL": { lat: 4.0951050, lon: 9.7411523 }, // OSM node/4332529897 amenity=post_office
        "Ancienne Chefferie Bomono-ba-Mbengue 1": { lat: 4.1381511, lon: 9.5914673 }, // OSM way/363306897 amenity=public_building
        "Assurance building": { lat: 4.0592897, lon: 9.7258913 }, // OSM node/4419001709 office=government
        "Bataillon Akwa Nord": { lat: 4.0982810, lon: 9.7441715 }, // OSM way/300147734 office=government
        "Bet X Building": { lat: 4.0592630, lon: 9.7241862 }, // OSM node/4419001716 office=government
        "BRIGARDE BONABERIE II": { lat: 4.0983541, lon: 9.6237570 }, // OSM node/4344498234 office=government
        "Campost": { lat: 4.0436847, lon: 9.6858767 }, // OSM way/299538711 office=government
        "Campost Akwa": { lat: 4.0453401, lon: 9.6935991 }, // OSM way/299550534 amenity=post_office
        "CAMTEL Cameroon": { lat: 4.0598608, lon: 9.7262514 }, // OSM node/4419001708 office=government
        "CARBAP": { lat: 4.0388319, lon: 9.6864140 }, // OSM way/299538464 office=government
        "Centre d'Etat Civil spécial": { lat: 4.1433677, lon: 9.5917199 }, // OSM way/363306411 amenity=public_building
        "Centre des affaires maritimes": { lat: 4.0447560, lon: 9.6851312 }, // OSM node/5451218321 office=government
        "Centre des imports bonaberi": { lat: 4.0801381, lon: 9.6692295 }, // OSM node/5994642787 office=government
        "centre état civil": { lat: 4.0783635, lon: 9.7321416 }, // OSM node/4397256994 office=government
        "Centre Multifonction de Bepanda": { lat: 4.0578945, lon: 9.7221364 }, // OSM node/4419001719 office=government
        "Centre Spécial d'État Civil d'Akwa Nord": { lat: 4.0782647, lon: 9.7181483 }, // OSM way/299768100 office=government
        "Cercle Municipal de Bonaberi": { lat: 4.0703209, lon: 9.6841666 }, // OSM node/7713307002 office=government
        "Chambre d'Agriculture": { lat: 4.0381308, lon: 9.6869816 }, // OSM way/299539439 office=government
        "Chefferie de Babenga": { lat: 4.1131754, lon: 9.5764200 }, // OSM way/368949542 amenity=public_building
        "Chefferie de Bekoko": { lat: 4.1183491, lon: 9.5761715 }, // OSM way/363342660 amenity=public_building
        "Chefferie de Biendende": { lat: 4.1559345, lon: 9.6406793 }, // OSM way/363166906 amenity=public_building
        "Chefferie de Bomono-ba-Jedou": { lat: 4.1570677, lon: 9.6146801 }, // OSM way/368950070 amenity=public_building
        "Chefferie de Bonadinde": { lat: 4.1475769, lon: 9.6267697 }, // OSM way/363172785 amenity=public_building
        "Chefferie de Njouki": { lat: 4.1455629, lon: 9.6199302 }, // OSM way/368949820 amenity=public_building
        "Chefferie Dikolo": { lat: 4.1385115, lon: 9.5934730 }, // OSM way/363306338 amenity=public_building
        "Chefferie du wouri": { lat: 4.0720560, lon: 9.6635262 }, // OSM node/4444144981 office=government
        "Chefferie Jombe de Bomono ba Mbengue 1": { lat: 4.1319394, lon: 9.5899164 }, // OSM way/363186913 amenity=public_building
        "Chefferie Ngwelle": { lat: 4.0822694, lon: 9.6483808 }, // OSM node/4468113304 office=government
        "Chefferie Nkone": { lat: 4.1380946, lon: 9.5910459 }, // OSM way/363362440 amenity=public_building
        "Chefferie Yapaki": { lat: 4.1273509, lon: 9.5875835 }, // OSM way/364194158 amenity=public_building
        "CNPS": { lat: 4.0404369, lon: 9.6893808 }, // OSM way/299550147 office=government
        "CNPS BONABERI": { lat: 4.0775729, lon: 9.6724889 }, // OSM node/7713485885 office=government
        "CNPS Direction Littoral Sud-Ouest": { lat: 4.0393909, lon: 9.6857098 }, // OSM way/299539732 office=government
        "Consulat d'Espagne": { lat: 4.0367971, lon: 9.6868191 }, // OSM way/299539756 office=diplomatic
        "Consulat du Canada": { lat: 4.0295524, lon: 9.6866203 }, // OSM way/299551044 office=diplomatic
        "Consulat du Congo": { lat: 4.0224000, lon: 9.6996200 }, // OSM relation/3983303 office=diplomatic
        "Consulat général de France": { lat: 4.0367745, lon: 9.6826730 }, // OSM node/6698694299 office=diplomatic
        "Consulat Honoraire de Russie": { lat: 4.0511507, lon: 9.6959855 }, // OSM node/2608216904 office=diplomatic
        "Consulate of Mali": { lat: 4.0198513, lon: 9.7064786 }, // OSM node/4997443321 office=diplomatic
        "Council": { lat: 4.0907087, lon: 9.6500009 }, // OSM way/298368805 office=government
        "Direction ENEO": { lat: 4.0261482, lon: 9.6915439 }, // OSM way/299538022 office=government
        "Etat Civil": { lat: 4.0781185, lon: 9.7493465 }, // OSM way/300207797 office=government
        "Fanhi": { lat: 4.0670001, lon: 9.7442542 }, // OSM node/6127559185 office=government
        "Finauges Consulting": { lat: 4.0596247, lon: 9.7253152 }, // OSM node/4419001710 office=government
        "GICAM": { lat: 4.0345795, lon: 9.6869854 }, // OSM way/299551890 office=government
        "Hôtel de Ville": { lat: 4.0416932, lon: 9.6858233 }, // OSM way/299539679 amenity=townhall
        "Hôtel de Ville - City Hall": { lat: 4.0372827, lon: 9.7564956 }, // OSM way/300313662 amenity=townhall
        "Hôtel de ville Douala IV": { lat: 4.0701733, lon: 9.6844972 }, // OSM way/299537305 amenity=townhall
        "Information Department for Customs": { lat: 4.0389409, lon: 9.6840839 }, // OSM node/5472663721 office=government
        "Institut National de Statistique": { lat: 4.0394822, lon: 9.6838816 }, // OSM way/299539189 office=government
        "Kribi Power Developpement Company": { lat: 4.0259784, lon: 9.6919116 }, // OSM way/299538881 office=government
        "MAETUR": { lat: 4.0857631, lon: 9.7351617 }, // OSM node/6121624085 office=government
        "Mairie de Douala 1er": { lat: 4.0495368, lon: 9.6909299 }, // OSM node/7038714186 office=government
        "Mairie de Douala 5": { lat: 4.0894513, lon: 9.7407448 }, // OSM way/456116146 amenity=townhall
        "mairie douala 5 eme": { lat: 4.0929968, lon: 9.7363089 }, // OSM node/9641661011 amenity=townhall
        "MINASS MINPROFF": { lat: 4.0440548, lon: 9.6859912 }, // OSM way/299546523 office=government
        "MINCOM": { lat: 4.0390952, lon: 9.6842566 }, // OSM way/299538698 office=government
        "MINDAF": { lat: 4.0452058, lon: 9.6864453 }, // OSM way/299539765 office=government
        "MINEFOP": { lat: 4.0376041, lon: 9.6870032 }, // OSM way/299546718 office=government
        "MINFOF": { lat: 4.0385385, lon: 9.6868895 }, // OSM way/299549981 office=government
        "MINISTÈRE DE L'ÉDUCATION DE BASE": { lat: 4.0363630, lon: 9.6835102 }, // OSM node/9215438419 office=government
        "Ministere de la Jeunesse et de L'education civique": { lat: 4.0529050, lon: 9.7195044 }, // OSM node/4419001722 office=government
        "MINJEUNE": { lat: 4.0390166, lon: 9.6831926 }, // OSM way/299547574 office=government
        "MINPOSTEL": { lat: 4.0438265, lon: 9.6858005 }, // OSM way/299544380 office=government
        "MINSANTE": { lat: 4.0380883, lon: 9.6833152 }, // OSM way/299539966 office=government
        "MINTSS": { lat: 4.0403650, lon: 9.6890162 }, // OSM way/299551466 office=government
        "nexttel office": { lat: 4.0487071, lon: 9.7005466 }, // OSM node/5084113621 office=government
        "Nigeria Consulate": { lat: 4.0420608, lon: 9.6895670 }, // OSM node/4143048991 office=diplomatic
        "Nigerian Consulate": { lat: 4.0559077, lon: 9.6986300 }, // OSM node/2519779262 office=diplomatic
        "perception de douala 5eme": { lat: 4.0971377, lon: 9.7410850 }, // OSM node/4333725631 office=government
        "Poste téléphonique": { lat: 4.1123414, lon: 9.6449413 }, // OSM node/4437403984 amenity=post_office
        "RDPC": { lat: 4.0797575, lon: 9.6661455 }, // OSM way/299452667 office=government
        "RECE FINANCES": { lat: 4.0449741, lon: 9.6865082 }, // OSM way/299537375 office=government
        "Recette municipale Douala 3ème": { lat: 4.0383739, lon: 9.7565154 }, // OSM node/4627914391 office=government
        "Services du Gouverneur": { lat: 4.0402993, lon: 9.6852075 }, // OSM way/299551374 office=government
        "Sous Préfecture Douala IV": { lat: 4.0708259, lon: 9.6857694 }, // OSM way/299544599 office=government
        "Trésorerie": { lat: 4.0443827, lon: 9.6866812 }, // OSM way/299539766 office=government
        "Voirie Municipale Douala": { lat: 4.0354060, lon: 9.6884607 }, // OSM node/7038513385 office=government
        "western Union 1": { lat: 4.0842953, lon: 9.7947233 }, // OSM node/11350139870 office=government
        // --- AJOUTS OVERPASS : BANQUES ET SERVICES FINANCIERS (38 lieux) ---
        "1sssz": { lat: 3.9886112, lon: 9.8053177 }, // OSM node/9967147617 amenity=bureau_de_change
        "Afriland First Bank Akwa Millenium": { lat: 4.0455337, lon: 9.6995546 }, // OSM way/410237695 amenity=bank
        "Afriland First Bank Ndokoti": { lat: 4.0435764, lon: 9.7427221 }, // OSM way/300109303 amenity=bank
        "Agence Bgfi Logpom": { lat: 4.0864063, lon: 9.7625653 }, // OSM node/11290658469 amenity=bank
        "BGFI": { lat: 4.0464156, lon: 9.6934331 }, // OSM node/13153101299 amenity=bank
        "BGFI BANK": { lat: 4.0359466, lon: 9.6873631 }, // OSM node/7038513185 amenity=bank
        "BGFI Bank Direction Générale": { lat: 4.0355146, lon: 9.6868824 }, // OSM way/299537822 amenity=bank
        "BGFI Banque": { lat: 4.0232834, lon: 9.7011278 }, // OSM way/776478544 amenity=bank
        "BICEC Akwa": { lat: 4.0552509, lon: 9.6989966 }, // OSM node/4522319943 amenity=bank
        "BICEC Bali": { lat: 4.0363593, lon: 9.6935734 }, // OSM node/4525298988 amenity=bank
        "BICEC Direction Générale": { lat: 4.0379160, lon: 9.6875499 }, // OSM way/410223392 amenity=bank
        "BICEC Ndokoti": { lat: 4.0447731, lon: 9.7461382 }, // OSM way/300147446 amenity=bank
        "CCA Akwa": { lat: 4.0438809, lon: 9.7021780 }, // OSM node/4524691147 amenity=bank
        "CCA Babacam": { lat: 4.0469272, lon: 9.6970808 }, // OSM way/299610225 amenity=bank
        "CCA BANK BONANJO": { lat: 4.0445481, lon: 9.6869566 }, // OSM node/7791072493 amenity=bank
        "CCA Direction secteur Littoral": { lat: 4.0481108, lon: 9.6937617 }, // OSM node/4523351569 amenity=bank
        "Express Union Finances Bonambappe": { lat: 4.0755688, lon: 9.6738052 }, // OSM node/7713479985 amenity=bank
        "Express Union Finances Bonassama": { lat: 4.0708608, lon: 9.6827420 }, // OSM node/7713316841 amenity=bank
        "Express Union la Paix": { lat: 4.0658790, lon: 9.7293679 }, // OSM way/299885754 amenity=bank
        "Express Union Mambanda 1": { lat: 4.0711026, lon: 9.6656438 }, // OSM node/4440836016 amenity=bank
        "Express Union Mambanda 2": { lat: 4.0689299, lon: 9.6595252 }, // OSM way/298443307 amenity=bank
        "Express Union Ndogbati": { lat: 4.0486437, lon: 9.7228314 }, // OSM node/4420372047 amenity=bank
        "Express Union Ndokoti 2": { lat: 4.0443075, lon: 9.7401172 }, // OSM node/4420373089 amenity=bank
        "Express Union Nyalla Pariso": { lat: 4.0247435, lon: 9.7926602 }, // OSM node/4447581356 amenity=bank
        "Express Union Omnisport 1": { lat: 4.0496603, lon: 9.7199519 }, // OSM way/299768637 amenity=bank
        "Express Union Pk10": { lat: 4.0496827, lon: 9.7735541 }, // OSM way/300434295 amenity=bank
        "Express Union pk12": { lat: 4.0633088, lon: 9.7865029 }, // OSM node/4413360080 amenity=bank
        "Express Union pk8": { lat: 4.0465817, lon: 9.7565032 }, // OSM node/4413430494 amenity=bank
        "Express Union SIC Cacoa": { lat: 4.0569538, lon: 9.7304210 }, // OSM node/4418786096 amenity=bank
        "Express Union Stade Omnisport": { lat: 4.0574921, lon: 9.7221927 }, // OSM node/4419001718 amenity=bank
        "Express Union (village song-makop)": { lat: 4.0111983, lon: 9.7349022 }, // OSM node/4413468048 amenity=bank
        "mobile money": { lat: 4.0322352, lon: 9.7891380 }, // OSM node/4447581365 amenity=bank
        "Société Générale Cameroun Bali": { lat: 4.0363534, lon: 9.6940016 }, // OSM node/4525301089 amenity=bank
        "Société Générale Denver": { lat: 4.0942326, lon: 9.7364743 }, // OSM way/456135973 amenity=bank
        "Société Générale du Cameroun": { lat: 4.0375891, lon: 9.7236939 }, // OSM node/13171687245 office=financial
        "Standard Chartered": { lat: 4.0520678, lon: 9.6963313 }, // OSM node/4523557426 amenity=bank
        "UBA Akwa": { lat: 4.0480674, lon: 9.6946849 }, // OSM node/6937118986 amenity=bank
        "Union Bank of Cameroon Plc": { lat: 4.0087353, lon: 9.7433339 }, // OSM node/13256665302 amenity=bank
        // --- AJOUTS OVERPASS : BARS ET VIE NOCTURNE (82 lieux) ---
        "Aboudem bar": { lat: 4.0668406, lon: 9.6540951 }, // OSM way/298368931 amenity=bar
        "Alt Jeannot": { lat: 4.0474919, lon: 9.7000735 }, // OSM node/4535709021 amenity=bar
        "Alt la joie": { lat: 4.0847888, lon: 9.6456649 }, // OSM node/4442114826 amenity=bar
        "Ambassador Bar": { lat: 4.0816906, lon: 9.6592063 }, // OSM way/298436019 amenity=bar
        "Américain bar": { lat: 4.0675997, lon: 9.7251166 }, // OSM node/8148305219 amenity=bar
        "Android Plus Bar": { lat: 4.0720976, lon: 9.7926391 }, // OSM way/300468846 amenity=bar
        "azsdez": { lat: 3.9866852, lon: 9.8102992 }, // OSM node/9967139817 amenity=bar
        "Baba bar": { lat: 4.0832887, lon: 9.6526646 }, // OSM node/4444144973 amenity=bar
        "Bar a Boko": { lat: 3.9943962, lon: 9.7627920 }, // OSM node/4446073963 amenity=bar
        "Bar All for One": { lat: 4.0715579, lon: 9.6661849 }, // OSM way/299451353 amenity=bar
        "Bar Ambassade Tshu fong": { lat: 4.0725500, lon: 9.6552414 }, // OSM way/298373419 amenity=bar
        "Bar Chez Dadado": { lat: 4.0730263, lon: 9.6644649 }, // OSM node/8234074037 amenity=bar
        "Bar la terre ne trompe pas": { lat: 4.1135503, lon: 9.6316879 }, // OSM node/4472464058 amenity=bar
        "Bar Morrell": { lat: 4.0685666, lon: 9.7270404 }, // OSM node/6459051286 amenity=bar
        "Bebop": { lat: 4.0253399, lon: 9.6981646 }, // OSM node/5030523723 amenity=bar
        "Beer Bar Yassa": { lat: 4.0012955, lon: 9.8043525 }, // OSM node/4447691231 amenity=bar
        "BERCI CAMEROUN": { lat: 4.1144478, lon: 9.5917554 }, // OSM way/369132544 amenity=nightclub
        "Bière Prix Normal": { lat: 4.0758851, lon: 9.7173750 }, // OSM node/4393873426 amenity=bar
        "Black Note": { lat: 4.0492947, lon: 9.6951893 }, // OSM node/4523351568 amenity=nightclub
        "Bolo Bar": { lat: 4.0686478, lon: 9.6590627 }, // OSM way/298447088 amenity=bar
        "Bonga Juice Bar": { lat: 4.0489777, lon: 9.7400194 }, // OSM node/4416224626 amenity=bar
        "Bottle Dance Bar": { lat: 4.0798276, lon: 9.6587232 }, // OSM node/4440834574 amenity=bar
        "cabaret Nicole Mara": { lat: 4.0711440, lon: 9.7154438 }, // OSM node/5812896018 amenity=bar
        "Carrefour bon blanc": { lat: 4.0231887, lon: 9.7647238 }, // OSM node/10968017905 amenity=bar
        "Cogefar Bar": { lat: 4.0478234, lon: 9.7700357 }, // OSM node/11767644569 amenity=bar
        "Complexe Casyan": { lat: 4.0740206, lon: 9.6764760 }, // OSM node/7713399886 amenity=bar
        "Davina snack bar": { lat: 4.0882506, lon: 9.7467034 }, // OSM node/6695869385 amenity=bar
        "Dernier Metro Bar": { lat: 4.0717187, lon: 9.6659779 }, // OSM way/299462451 amenity=bar
        "Dorsi Prestige": { lat: 4.0508586, lon: 9.7385401 }, // OSM node/4416224633 amenity=bar
        "Dubai snack": { lat: 4.0862754, lon: 9.6654754 }, // OSM node/4449200635 amenity=bar
        "ENTREE AUBERGE": { lat: 4.0680651, lon: 9.7907568 }, // OSM node/4394185982 amenity=bar
        "Equinox Bar": { lat: 4.0504056, lon: 9.7001123 }, // OSM node/7264640619 amenity=bar
        "Escale Bar": { lat: 4.1034909, lon: 9.6364982 }, // OSM way/298329331 amenity=bar
        "Force Tranquille": { lat: 4.0572650, lon: 9.7298698 }, // OSM node/3046388728 amenity=bar
        "Garage Bar": { lat: 4.0718589, lon: 9.6748339 }, // OSM way/299454164 amenity=bar
        "Goût Force Bar": { lat: 4.0221774, lon: 9.7942217 }, // OSM node/4447581352 amenity=bar
        "Hong Kong City": { lat: 4.0767370, lon: 9.6642487 }, // OSM node/4441800318 amenity=bar
        "Ibiza Club": { lat: 4.0535466, lon: 9.6979894 }, // OSM node/4524060076 amenity=nightclub
        "Jnathinho": { lat: 4.1016264, lon: 9.6383076 }, // OSM way/298328356 amenity=bar
        "Jubile bar towoh": { lat: 4.1119843, lon: 9.6325413 }, // OSM node/4472464055 amenity=bar
        "L'Etoile Club": { lat: 4.0533968, lon: 9.6982820 }, // OSM way/299607816 amenity=nightclub
        "L'Olympia": { lat: 4.0453748, lon: 9.6880164 }, // OSM way/294261734 amenity=nightclub
        "La Cave du 5è Arrond.": { lat: 4.0900302, lon: 9.7406502 }, // OSM node/12753175670 amenity=bar
        "La Folie Douce": { lat: 4.0919642, lon: 9.7466828 }, // OSM node/5923727486 amenity=bar
        "La Reine+": { lat: 4.0504137, lon: 9.6974032 }, // OSM way/458343742 amenity=bar
        "Las Vegas VIP": { lat: 4.0825382, lon: 9.7293363 }, // OSM node/6696017885 amenity=nightclub
        "Le BAO": { lat: 4.1546653, lon: 9.6137764 }, // OSM way/363275542 amenity=bar
        "LE BOURGET": { lat: 4.0499852, lon: 9.7334399 }, // OSM way/410047262 amenity=bar
        "Le Cheval Blanc": { lat: 4.0615136, lon: 9.7130984 }, // OSM node/4465139090 amenity=bar
        "Le Golf Snack Bar": { lat: 4.0476104, lon: 9.7686441 }, // OSM node/4413468298 amenity=bar
        "Le Grey": { lat: 4.0236047, lon: 9.6951251 }, // OSM node/10693928905 amenity=bar
        "Le Kevazingo Snack Bar": { lat: 4.0049948, lon: 9.8028416 }, // OSM node/4447691251 amenity=bar
        "Le Mozart Snack bar": { lat: 4.0017557, lon: 9.8044893 }, // OSM node/4447691232 amenity=bar
        "Le Pentagone": { lat: 4.1045594, lon: 9.6178959 }, // OSM node/4523743225 amenity=bar
        "Le Pentagone Bar": { lat: 4.0791397, lon: 9.6584850 }, // OSM node/4440834575 amenity=bar
        "Le Printemps": { lat: 4.0488329, lon: 9.6958708 }, // OSM node/4356061396 amenity=bar
        "Le Senat": { lat: 4.0529666, lon: 9.6948599 }, // OSM node/2120514785 amenity=nightclub
        "Le Speed Snack Bar": { lat: 4.0953854, lon: 9.6473103 }, // OSM way/298311135 amenity=bar
        "Le Vietnam": { lat: 4.0713862, lon: 9.7921839 }, // OSM node/8014202685 amenity=nightclub
        "Libanais snack club": { lat: 4.0613537, lon: 9.7847225 }, // OSM way/300469399 amenity=bar
        "Loko Bar": { lat: 4.0628728, lon: 9.7085110 }, // OSM node/4340949890 amenity=bar
        "Mangwa bar": { lat: 4.0761765, lon: 9.6618508 }, // OSM node/4441800319 amenity=bar
        "Marie Shaba Alias Carter": { lat: 4.0427476, lon: 9.7139714 }, // OSM node/13760089519 amenity=bar
        "Moa bar": { lat: 4.0739066, lon: 9.6638811 }, // OSM way/298436045 amenity=bar
        "New Eldorado vip bar": { lat: 4.1125019, lon: 9.6451559 }, // OSM node/4437403983 amenity=bar
        "Nicolas bar": { lat: 4.0155745, lon: 9.7274964 }, // OSM node/6374398705 amenity=bar
        "Nuit de Rose": { lat: 4.0733888, lon: 9.7163994 }, // OSM node/4393873417 amenity=bar
        "Parlez Encore": { lat: 4.1446701, lon: 9.5901206 }, // OSM way/363362314 amenity=nightclub
        "Pharmacie de la Garde": { lat: 4.0622453, lon: 9.7861281 }, // OSM node/14062516114 amenity=bar
        "Planete Njeka Snack Bar": { lat: 4.0074529, lon: 9.8010702 }, // OSM node/4447691262 amenity=bar
        "Prestige london beach": { lat: 4.0901321, lon: 9.6542822 }, // OSM way/298369241 amenity=bar
        "Quatier General Bar": { lat: 4.0687924, lon: 9.6561936 }, // OSM way/298371158 amenity=bar
        "Rendez-Vous Bar Dancing": { lat: 4.1025841, lon: 9.6367947 }, // OSM way/298323912 amenity=nightclub
        "Repère des amis": { lat: 4.0791050, lon: 9.6586379 }, // OSM node/4440834576 amenity=bar
        "Rocks Bar": { lat: 4.0245024, lon: 9.7017140 }, // OSM node/4259597176 amenity=bar
        "SENA BAR": { lat: 4.0914294, lon: 9.5852526 }, // OSM way/366303931 amenity=bar
        "Snack bar la différence": { lat: 4.0535979, lon: 9.7647752 }, // OSM node/10727081960 amenity=nightclub
        "Snack Bar Yassa": { lat: 4.0079796, lon: 9.8013640 }, // OSM node/4447691261 amenity=bar
        "Therapy Lounge": { lat: 4.0245017, lon: 9.7046577 }, // OSM way/299616975 amenity=bar
        "Troi Foi Rien": { lat: 4.0467693, lon: 9.6994566 }, // OSM node/4535708990 amenity=bar
        "Wamba Bar": { lat: 4.0685184, lon: 9.6588890 }, // OSM way/298435083 amenity=bar
        "Whatsapp Vip": { lat: 4.0203308, lon: 9.7608800 }, // OSM node/14060258912 amenity=bar
        // --- AJOUTS OVERPASS : COMMERCES ET MARCHÉS (64 lieux) ---
        "BAO": { lat: 4.0898767, lon: 9.7397594 }, // OSM node/12753135524 shop=supermarket
        "Brocante": { lat: 4.0877735, lon: 9.6639514 }, // OSM node/4449200637 shop=supermarket
        "BUCAVOYAGES": { lat: 4.0420577, lon: 9.7160655 }, // OSM node/5921497786 shop=travel_agency
        "Carrefour": { lat: 4.0858148, lon: 9.7675417 }, // OSM node/12753176017 amenity=marketplace
        "Carrefour Market Ancien Dalip": { lat: 4.0457696, lon: 9.6980339 }, // OSM way/456185279 shop=supermarket
        "Carrefour Market Logpom": { lat: 4.0861180, lon: 9.7671557 }, // OSM node/11290665469 shop=supermarket
        "Casino": { lat: 4.0234911, lon: 9.6976064 }, // OSM way/457509220 shop=supermarket
        "Centre commercial Chinois": { lat: 4.0516617, lon: 9.6960085 }, // OSM node/4527191480 shop=supermarket
        "CFAO Equipement": { lat: 4.0676380, lon: 9.6829794 }, // OSM way/299544316 shop=department_store
        "China Mall": { lat: 4.0734632, lon: 9.7930551 }, // OSM node/11419797269 shop=supermarket
        "China Mall pk13": { lat: 4.0730011, lon: 9.7929899 }, // OSM node/11290668669 shop=supermarket
        "Délices": { lat: 4.0513028, lon: 9.6956510 }, // OSM node/2608216906 amenity=cafe
        "Divkaran": { lat: 4.0470912, lon: 9.6959717 }, // OSM node/4523625593 shop=supermarket
        "Domino": { lat: 4.0864642, lon: 9.7626657 }, // OSM node/11290658470 shop=supermarket
        "Douala Grand Mall": { lat: 4.0231292, lon: 9.7198377 }, // OSM way/868861432 shop=mall
        "Eco Marché": { lat: 4.0615935, lon: 9.7003121 }, // OSM way/299607109 shop=supermarket
        "Ets Progrès Plus": { lat: 4.0429376, lon: 9.7138036 }, // OSM node/13760089517 shop=wholesale
        "FOKOU SARL": { lat: 4.0598785, lon: 9.6995633 }, // OSM way/410257551 shop=department_store
        "Fruit Cam SARL": { lat: 4.0528434, lon: 9.6953190 }, // OSM way/299547780 shop=supermarket
        "Garmin Store": { lat: 4.0422101, lon: 9.6948382 }, // OSM node/3257362343 shop=supermarket
        "Grand Mall Douala": { lat: 4.0230104, lon: 9.7196863 }, // OSM node/13250348974 shop=supermarket
        "Groupe Référence SARL": { lat: 4.0414329, lon: 9.7408557 }, // OSM way/300106378 shop=supermarket
        "Home Center": { lat: 4.0928462, lon: 9.7461335 }, // OSM node/14031657936 shop=supermarket
        "Kadji Square": { lat: 4.0351268, lon: 9.6940930 }, // OSM way/394925790 shop=mall
        "L'Atrium": { lat: 4.0470549, lon: 9.6897307 }, // OSM way/394955879 shop=mall
        "Leader Price": { lat: 4.0553845, lon: 9.6949942 }, // OSM node/2608217061 shop=supermarket
        "Marché Central de Douala": { lat: 4.0358140, lon: 9.7055830 }, // OSM way/230105347 amenity=marketplace
        "Marché Cité des Palmiers": { lat: 4.0523887, lon: 9.7641123 }, // OSM way/454557578 amenity=marketplace
        "Marché Congo": { lat: 4.0405134, lon: 9.7036576 }, // OSM way/455844761 amenity=marketplace
        "Marché de Bonamoussadi": { lat: 4.0933329, lon: 9.7378966 }, // OSM way/450614579 amenity=marketplace
        "Marché de Bonassama": { lat: 4.0719488, lon: 9.6870095 }, // OSM way/454505941 amenity=marketplace
        "Marché du rail Ngwele": { lat: 4.0941044, lon: 9.6475231 }, // OSM way/456102684 amenity=marketplace
        "Marché Grand Hangar": { lat: 4.0834715, lon: 9.6610600 }, // OSM way/454390361 amenity=marketplace
        "Marché Logpom": { lat: 4.0853807, lon: 9.7649594 }, // OSM way/457411419 amenity=marketplace
        "Marché Madagascar": { lat: 4.0275348, lon: 9.7342420 }, // OSM way/454405514 amenity=marketplace
        "Marché Mboppi": { lat: 4.0467959, lon: 9.7148621 }, // OSM way/454516520 amenity=marketplace
        "Marché Monkam de Ndokoti": { lat: 4.0446197, lon: 9.7442102 }, // OSM way/454527118 amenity=marketplace
        "Marché New Deïdo": { lat: 4.0571379, lon: 9.7156619 }, // OSM way/230089937 amenity=marketplace
        "Marché Nkololoun": { lat: 4.0364676, lon: 9.7117104 }, // OSM way/230105349 amenity=marketplace
        "Marché Oignon": { lat: 4.0310337, lon: 9.7177034 }, // OSM way/455805288 amenity=marketplace
        "Marché PK10": { lat: 4.0490444, lon: 9.7727040 }, // OSM way/855912602 amenity=marketplace
        "Marché pk12": { lat: 4.0627582, lon: 9.7862998 }, // OSM node/4413360079 amenity=marketplace
        "Marché SAKER": { lat: 4.0666740, lon: 9.7090998 }, // OSM node/4393873408 shop=mall
        "Marché Sandaga": { lat: 4.0615389, lon: 9.7025470 }, // OSM way/451411193 amenity=marketplace
        "Marché Tanko": { lat: 4.0970263, lon: 9.6527903 }, // OSM way/449371638 amenity=marketplace
        "Menoua Bus Agency": { lat: 4.0668661, lon: 9.7256495 }, // OSM node/4464961875 shop=travel_agency
        "Niki Gros": { lat: 4.0469030, lon: 9.6991173 }, // OSM node/4535708988 shop=supermarket
        "Petit Marché": { lat: 4.0539550, lon: 9.7360512 }, // OSM way/299932012 shop=supermarket
        "Petit Marché Akwa Nord": { lat: 4.0825175, lon: 9.7188840 }, // OSM node/4393873431 amenity=marketplace
        "Petit marché Logbaba": { lat: 4.0372655, lon: 9.7588885 }, // OSM node/4540317364 amenity=marketplace
        "petit marché nyalla": { lat: 4.0321646, lon: 9.7888874 }, // OSM node/4447581364 amenity=marketplace
        "Q&J Cameroun SARL": { lat: 4.0427907, lon: 9.7138775 }, // OSM node/13760089518 shop=wholesale
        "Shopping": { lat: 4.0875574, lon: 9.6638765 }, // OSM way/298435556 shop=supermarket
        "Sipal": { lat: 4.0490351, lon: 9.6955368 }, // OSM node/8786796420 shop=supermarket
        "Spar": { lat: 4.0472423, lon: 9.6897444 }, // OSM node/3978403580 shop=supermarket
        "Supermarché": { lat: 4.0471816, lon: 9.7297791 }, // OSM way/299876060 shop=supermarket
        "Supermarché KADO": { lat: 4.0262634, lon: 9.7005849 }, // OSM node/9083918817 shop=supermarket
        "Supermarché Le Bouquet F.P.": { lat: 4.0441472, lon: 9.7440436 }, // OSM node/4510782405 shop=supermarket
        "Total": { lat: 4.0989583, lon: 9.6370815 }, // OSM way/409957878 amenity=fuel
        "Touristique Express": { lat: 4.0339417, lon: 9.7399531 }, // OSM node/14452105380 shop=travel_agency
        "Transporteurs Kousseri": { lat: 4.0389023, lon: 9.7030989 }, // OSM node/6640575285 shop=travel_agency
        "Trésor Voyages": { lat: 4.0728966, lon: 9.7250137 }, // OSM node/4464961876 shop=travel_agency
        "Vita Shop": { lat: 4.0678118, lon: 9.7108955 }, // OSM node/4393873412 shop=supermarket
        "Vitashop/Generfop": { lat: 4.0922654, lon: 9.6558544 }, // OSM node/4740242323 shop=department_store
        // --- AJOUTS OVERPASS : ENTREPRISES ET ORGANISATIONS (6 lieux) ---
        "MTN": { lat: 4.0560613, lon: 9.6999118 }, // OSM way/299611468 office=telecommunication
        "MTN Cameroon Head Office": { lat: 4.0559775, lon: 9.7001986 }, // OSM node/4402139889 office=telecommunication
        "MTN Cameroun": { lat: 4.0208855, lon: 9.7364597 }, // OSM way/300011685 office=telecommunication
        "PLATEAUX JOSS": { lat: 4.0462322, lon: 9.6868480 }, // OSM way/299550206 amenity=nightclub
        "Radio Solution": { lat: 4.0536766, lon: 9.7056539 }, // OSM node/4402478168 office=telecommunication
        "YOOMEE": { lat: 4.0431855, lon: 9.6890277 }, // OSM way/299537166 office=telecommunication
        // --- AJOUTS OVERPASS : HÉBERGEMENT (162 lieux) ---
        "Adamaoua Hotel": { lat: 4.0422720, lon: 9.6983610 }, // OSM way/299613530 tourism=hotel
        "Akanji Residence": { lat: 4.0777580, lon: 9.7770596 }, // OSM node/4934464321 tourism=hostel
        "Akem’s House": { lat: 4.0697365, lon: 9.6472853 }, // OSM node/5939380885 tourism=guest_house
        "Akena City Hotel": { lat: 4.0503831, lon: 9.7016774 }, // OSM way/456201212 tourism=hotel
        "Akwa Palace": { lat: 4.0499868, lon: 9.6955191 }, // OSM way/456011466 tourism=hotel
        "Auberge Welcome": { lat: 4.0533012, lon: 9.7673046 }, // OSM node/1885503049 tourism=motel
        "Authentica Hotel": { lat: 4.1056619, lon: 9.6195103 }, // OSM way/363336781 tourism=hotel
        "Beauséjour Mirabel": { lat: 4.0507699, lon: 9.6933375 }, // OSM relation/3982268 tourism=hotel
        "Befemen Building": { lat: 4.0120214, lon: 9.7329979 }, // OSM way/299938860 tourism=hotel
        "Bete Akwa": { lat: 4.0463862, lon: 9.6999920 }, // OSM way/457427462 tourism=hotel
        "BEUTEUMEN Building (GSEC SARL)": { lat: 4.0120226, lon: 9.7329993 }, // OSM node/4413468044 tourism=hotel
        "Canovas Prestige": { lat: 4.0500812, lon: 9.7334576 }, // OSM way/299931558 tourism=hotel
        "Capitol Hôtel": { lat: 4.0603615, lon: 9.7233429 }, // OSM way/299770492 tourism=hotel
        "Casyan Hotel": { lat: 4.0910952, lon: 9.6578457 }, // OSM way/455148247 tourism=hotel
        "Cela hôtel": { lat: 4.0686332, lon: 9.7266054 }, // OSM node/6459051285 tourism=hotel
        "Chicago Palace": { lat: 4.0283869, lon: 9.7359460 }, // OSM way/299940481 tourism=hotel
        "Chidjame's Home": { lat: 4.0219735, lon: 9.7430321 }, // OSM node/5006412721 tourism=guest_house
        "Deido Palace": { lat: 4.0613468, lon: 9.7064838 }, // OSM way/299615930 tourism=hotel
        "Denver Plaza": { lat: 4.0882925, lon: 9.7359035 }, // OSM way/299930064 tourism=hotel
        "Dianna": { lat: 4.0854020, lon: 9.7542457 }, // OSM way/300245979 tourism=hotel
        "Disney Palace": { lat: 4.0780212, lon: 9.7322607 }, // OSM node/4397256995 tourism=hotel
        "Djeuga palace": { lat: 4.0421145, lon: 9.6911000 }, // OSM node/6612162985 tourism=hotel
        "DK Hotel": { lat: 4.0760451, lon: 9.6732349 }, // OSM node/4749623121 tourism=hotel
        "Dream Palace Hotel": { lat: 4.0533178, lon: 9.7366704 }, // OSM node/4419001730 tourism=hotel
        "Dzhken": { lat: 4.0758303, lon: 9.6732000 }, // OSM way/409984878 tourism=hostel
        "Emeline": { lat: 4.0502471, lon: 9.6992785 }, // OSM node/5148254321 tourism=guest_house
        "Emilia Hôtel": { lat: 4.0110781, lon: 9.7321906 }, // OSM way/449437626 tourism=hotel
        "Eva Hotel pk8": { lat: 4.0465529, lon: 9.7546586 }, // OSM way/300257330 tourism=hotel
        "Facebook club": { lat: 4.0526275, lon: 9.7367123 }, // OSM way/300011168 tourism=hotel
        "Fali Concorde Hôtel": { lat: 4.0785916, lon: 9.7935417 }, // OSM node/12118856202 tourism=hotel
        "Fly City": { lat: 4.0775104, lon: 9.7314470 }, // OSM way/299875615 tourism=hotel
        "Foprolux Palace": { lat: 4.0791123, lon: 9.7534877 }, // OSM node/13760185442 tourism=hotel
        "Gasland Hotel": { lat: 4.0828263, lon: 9.7742802 }, // OSM node/4389097686 tourism=hotel
        "Hibiscus": { lat: 4.0995384, lon: 9.7348814 }, // OSM way/299930442 tourism=hotel
        "Hila hôtel": { lat: 4.0437368, lon: 9.7078657 }, // OSM node/6534453787 tourism=hotel
        "Hôtel": { lat: 4.0839111, lon: 9.7423652 }, // OSM way/300094365 tourism=hotel
        "Hotel Amities": { lat: 4.0680427, lon: 9.7252198 }, // OSM node/6300268085 tourism=hotel
        "Hotel Augusta": { lat: 4.0920673, lon: 9.6414693 }, // OSM way/409970611 tourism=hotel
        "Hôtel Barcelone": { lat: 4.0325328, lon: 9.7252478 }, // OSM node/5994652585 tourism=hotel
        "Hôtel Beau Rivage": { lat: 4.0410161, lon: 9.6895775 }, // OSM way/299551904 tourism=hotel
        "hotel belavie": { lat: 4.0483319, lon: 9.7196686 }, // OSM way/299769363 tourism=hotel
        "Hotel Bijoux": { lat: 4.0919808, lon: 9.7462234 }, // OSM node/4333925426 tourism=hotel
        "Hôtel Bonambappe": { lat: 4.0757927, lon: 9.6735841 }, // OSM node/7713479687 tourism=hotel
        "Hotel Campagne": { lat: 4.0833874, lon: 9.7501454 }, // OSM way/300206611 tourism=hotel
        "Hôtel Carington": { lat: 4.0277264, lon: 9.7354331 }, // OSM way/299931574 tourism=hotel
        "Hotel Clichy Atlantic": { lat: 4.0833020, lon: 9.7460714 }, // OSM way/410037014 tourism=hotel
        "Hôtel de France": { lat: 4.0847831, lon: 9.7436567 }, // OSM way/300096909 tourism=hotel
        "Hotel Déborah": { lat: 4.0694245, lon: 9.7200881 }, // OSM node/8148288220 tourism=hotel
        "Hôtel DORIS": { lat: 4.0456245, lon: 9.6995998 }, // OSM node/6633202285 tourism=hotel
        "Hotel du Plateau": { lat: 4.0349287, lon: 9.7351067 }, // OSM way/454412798 tourism=hotel
        "Hôtel du Rail": { lat: 4.0949233, lon: 9.6457491 }, // OSM way/456102680 tourism=hotel
        "Hotel Ellisam": { lat: 4.0424590, lon: 9.7148303 }, // OSM node/13760089520 tourism=hotel
        "Hotel Joanes": { lat: 4.0821231, lon: 9.7297342 }, // OSM node/4394643451 tourism=hotel
        "Hotel Jonavi": { lat: 4.0423023, lon: 9.7153800 }, // OSM node/13760089521 tourism=hotel
        "Hôtel Kampa": { lat: 4.0095693, lon: 9.7321661 }, // OSM way/299875491 tourism=hotel
        "Hotel KDV": { lat: 4.0795369, lon: 9.6669137 }, // OSM way/299453581 tourism=hotel
        "Hôtel Krystal Palace": { lat: 4.0571427, lon: 9.6994240 }, // OSM node/9151105517 tourism=hotel
        "Hôtel l’Oubangui": { lat: 4.0500847, lon: 9.6978535 }, // OSM node/7929530785 tourism=hotel
        "Hôtel la Cachette": { lat: 4.0810300, lon: 9.7847812 }, // OSM node/5922372585 tourism=hotel
        "Hotel La Côte": { lat: 4.0458302, lon: 9.7090328 }, // OSM way/299694954 tourism=hotel
        "Hôtel La Falaise Bonapriso": { lat: 4.0281564, lon: 9.6985767 }, // OSM node/9151148017 tourism=hotel
        "Hotel Le Bien": { lat: 4.0962157, lon: 9.6384636 }, // OSM way/409961541 tourism=hotel
        "Hôtel le Boa": { lat: 4.0854881, lon: 9.7235339 }, // OSM node/4394643443 tourism=hotel
        "Hôtel le Ghope": { lat: 4.0997891, lon: 9.7382803 }, // OSM node/4332399881 tourism=hotel
        "Hotel le Ndé": { lat: 4.0587442, lon: 9.7008563 }, // OSM way/299607096 tourism=hotel
        "Hôtel le Select": { lat: 4.0563862, lon: 9.7358761 }, // OSM node/6685468787 tourism=hotel
        "Hotel Le Sentier": { lat: 4.0938557, lon: 9.6428530 }, // OSM way/298313881 tourism=hotel
        "Hotel Le Sportif": { lat: 4.0211581, lon: 9.7026992 }, // OSM way/299616388 tourism=hotel
        "Hôtel Le Temps": { lat: 4.0706245, lon: 9.7238797 }, // OSM way/299830131 tourism=hotel
        "Hôtel Madiba": { lat: 4.0751700, lon: 9.7174802 }, // OSM way/299776513 tourism=hotel
        "Hotel Maillot": { lat: 4.0016747, lon: 9.7610480 }, // OSM node/4413468077 tourism=hotel
        "Hôtel MAJOR": { lat: 4.1261180, lon: 9.5886443 }, // OSM way/369083360 tourism=hostel
        "Hotel Man": { lat: 4.0498310, lon: 9.7019765 }, // OSM node/4535709013 tourism=hotel
        "Hôtel Manengole": { lat: 4.0227160, lon: 9.7361119 }, // OSM way/299931911 tourism=hotel
        "Hotel Maxim's de Paris": { lat: 4.0636475, lon: 9.7051074 }, // OSM way/299608863 tourism=hotel
        "Hotel Mbanya": { lat: 4.0834532, lon: 9.7276273 }, // OSM way/299833271 tourism=hotel
        "Hotel Nanfan's": { lat: 4.0921476, lon: 9.7466139 }, // OSM node/4333925427 tourism=hotel
        "Hotel Nanfang’s": { lat: 4.0910736, lon: 9.7467647 }, // OSM node/6695921885 tourism=hotel
        "Hotel Neupateng": { lat: 4.0249571, lon: 9.7346384 }, // OSM relation/3988595 tourism=hotel
        "Hotel Ngoute": { lat: 4.0942057, lon: 9.6462879 }, // OSM way/298313638 tourism=hotel
        "Hotel Pacific": { lat: 4.0633226, lon: 9.7055384 }, // OSM way/299614853 tourism=hotel
        "Hôtel Peninsula Plaza": { lat: 4.0841235, lon: 9.7352313 }, // OSM way/299931092 tourism=hotel
        "Hotel Porte Maillot": { lat: 3.9999355, lon: 9.7648606 }, // OSM node/4298953600 tourism=hotel
        "hôtel président": { lat: 4.0564269, lon: 9.7653939 }, // OSM node/14129316401 tourism=hotel
        "Hotel Prince de Galles": { lat: 4.0544656, lon: 9.6953268 }, // OSM node/2608216926 tourism=hotel
        "Hotel Royal": { lat: 4.0796811, lon: 9.6708971 }, // OSM way/409980632 tourism=hotel
        "Hotel saint James": { lat: 4.0900583, lon: 9.7424927 }, // OSM node/6154795288 tourism=hotel
        "Hôtel Santa Barbara": { lat: 4.0837964, lon: 9.7399514 }, // OSM way/300025079 tourism=hotel
        "Hotel Sawa": { lat: 4.0340055, lon: 9.6836981 }, // OSM way/301118742 tourism=hotel
        "Hotel Sial": { lat: 4.0855813, lon: 9.7546176 }, // OSM way/300249395 tourism=hotel
        "Hotel Sky": { lat: 4.0199895, lon: 9.6991951 }, // OSM relation/3983271 tourism=hotel
        "Hotel Sportif Bassa VIP": { lat: 4.0378934, lon: 9.7499700 }, // OSM way/410049696 tourism=hotel
        "Hotel Tchero": { lat: 4.0338066, lon: 9.6884022 }, // OSM node/4310405390 tourism=hotel
        "Hotel Yangs": { lat: 4.0985058, lon: 9.7359036 }, // OSM way/299931949 tourism=hotel
        "Hotels la Falaise": { lat: 4.0456072, lon: 9.6869587 }, // OSM node/6521004185 tourism=hotel
        "house": { lat: 4.0173211, lon: 9.7066278 }, // OSM node/5207347021 tourism=hotel
        "Hunter Sgare": { lat: 4.0106422, lon: 9.7313205 }, // OSM way/299875587 tourism=hotel
        "Ibis": { lat: 4.0392409, lon: 9.6875931 }, // OSM way/299539844 tourism=hotel
        "Jet Hôtel": { lat: 4.0102830, lon: 9.7327248 }, // OSM way/299937284 tourism=hotel
        "kremlin hôtel": { lat: 4.0993901, lon: 9.7369844 }, // OSM node/4332399879 tourism=hotel
        "La Falaise Bonanjo": { lat: 4.0464512, lon: 9.6879498 }, // OSM way/410226820 tourism=hotel
        "Laguna Palace": { lat: 4.0943341, lon: 9.6513932 }, // OSM way/455142070 tourism=hotel
        "Le Château": { lat: 4.0344836, lon: 9.7252423 }, // OSM node/13913338971 tourism=hotel
        "Le Lido": { lat: 4.0485084, lon: 9.6930277 }, // OSM way/299550544 tourism=hotel
        "Le Majestic Akwa": { lat: 4.0549241, lon: 9.6976720 }, // OSM way/299607270 tourism=hotel
        "Le Majestic d'Akwa": { lat: 4.0546309, lon: 9.6982135 }, // OSM node/4522318303 tourism=hotel
        "Le Mogapole": { lat: 4.1096354, lon: 9.6218835 }, // OSM way/363349393 tourism=hotel
        "Le Plessis Trévise": { lat: 4.0878233, lon: 9.7575089 }, // OSM node/9992410617 tourism=hotel
        "Liberté Hotel": { lat: 4.0742955, lon: 9.6780873 }, // OSM way/299539569 tourism=hotel
        "Lively Hotel": { lat: 4.0830794, lon: 9.7453102 }, // OSM node/3053355291 tourism=hotel
        "Lydie NONO": { lat: 4.0676363, lon: 9.7229176 }, // OSM node/4592996589 tourism=guest_house
        "Mac’s House": { lat: 4.0920290, lon: 9.7518170 }, // OSM node/5929476385 tourism=guest_house
        "Maison bonamoussadi": { lat: 4.0984524, lon: 9.7390714 }, // OSM node/6119459687 tourism=guest_house
        "Makepe Palace": { lat: 4.0852686, lon: 9.7556641 }, // OSM way/410036663 tourism=hotel
        "Mambanda City": { lat: 4.0711800, lon: 9.6656245 }, // OSM way/298440060 tourism=hotel
        "Manengouba": { lat: 4.0655441, lon: 9.7118549 }, // OSM node/7847553587 tourism=hotel
        "MELROSE PALACE MOTEL": { lat: 4.0494143, lon: 9.6975712 }, // OSM node/6074377486 tourism=motel
        "Metro Motel Mambanda": { lat: 4.0686031, lon: 9.6555793 }, // OSM way/298380545 tourism=motel
        "Miami Motel Bonaberi": { lat: 4.0987461, lon: 9.6529450 }, // OSM node/12009142778 tourism=hotel
        "MMAWEL": { lat: 3.9919054, lon: 9.7926020 }, // OSM node/13954314399 tourism=hotel
        "Mondial Hôtel": { lat: 4.0162186, lon: 9.7275114 }, // OSM way/299823789 tourism=hotel
        "Mont ESSEC": { lat: 4.0565140, lon: 9.7371396 }, // OSM way/300011561 tourism=hotel
        "Motel": { lat: 4.1109418, lon: 9.6013051 }, // OSM way/369083363 tourism=hostel
        "Motel Étoile": { lat: 4.0789500, lon: 9.7533734 }, // OSM way/300246937 tourism=motel
        "Motel Kemat": { lat: 4.0363363, lon: 9.7254555 }, // OSM node/13326870621 tourism=motel
        "Motel Lina Palace": { lat: 3.9974872, lon: 9.7667367 }, // OSM way/300398086 tourism=motel
        "Motel Neupateng Plus": { lat: 4.0168150, lon: 9.7336456 }, // OSM way/409820628 tourism=motel
        "Moulin Rouge": { lat: 4.0854388, lon: 9.7546898 }, // OSM way/300250629 tourism=hotel
        "Nations Of Hotel": { lat: 4.0386100, lon: 9.6838690 }, // OSM way/410224144 tourism=hotel
        "nhà công vụ Nexttel": { lat: 4.0173944, lon: 9.7066143 }, // OSM node/4676942890 tourism=guest_house
        "NkolMbong PK21 Place HM": { lat: 4.1039444, lon: 9.8405498 }, // OSM node/14357994901 tourism=guest_house
        "Noubou": { lat: 4.0257069, lon: 9.7020515 }, // OSM node/10582520905 tourism=hotel
        "Omega 104": { lat: 4.0375492, lon: 9.6896972 }, // OSM way/299539951 tourism=hotel
        "Opium Paradise": { lat: 4.0428287, lon: 9.7137085 }, // OSM node/13760089515 tourism=hotel
        "Pente Hotel": { lat: 4.0951887, lon: 9.6527276 }, // OSM way/298378653 tourism=hotel
        "Planet Hotel": { lat: 4.0531526, lon: 9.6951374 }, // OSM node/2120512794 tourism=hotel
        "Pouble": { lat: 4.0684552, lon: 9.6553202 }, // OSM way/298379221 tourism=hotel
        "Procure - Centre d'accueil missionnaire": { lat: 4.0545945, lon: 9.6970137 }, // OSM node/10215220426 tourism=hotel
        "Pullmann Douala Rabingha": { lat: 4.0352920, lon: 9.6830092 }, // OSM way/299548310 tourism=hotel
        "Repos Roi": { lat: 4.0844500, lon: 9.7733910 }, // OSM node/13206753072 tourism=hotel
        "Résidence La Falaise": { lat: 4.0470894, lon: 9.6935361 }, // OSM way/299551334 tourism=hotel
        "Residence La Reine": { lat: 4.0765937, lon: 9.7467524 }, // OSM node/4895885523 tourism=guest_house
        "Résidence Maria Coretti": { lat: 4.0871545, lon: 9.7438247 }, // OSM node/4333925421 tourism=hotel
        "Royal Oaks residence": { lat: 4.0857876, lon: 9.7577820 }, // OSM node/4909359126 tourism=hotel
        "Royal Palace": { lat: 4.0796550, lon: 9.6708302 }, // OSM way/299453602 tourism=hotel
        "Ruccotel": { lat: 4.0475685, lon: 9.7692418 }, // OSM node/4413468300 tourism=hotel
        "Safana": { lat: 4.0159749, lon: 9.7276581 }, // OSM way/409822011 tourism=hotel
        "Saffana Hotel": { lat: 4.0160137, lon: 9.7271657 }, // OSM node/13326816592 tourism=hotel
        "Seamen's Mission": { lat: 4.0483533, lon: 9.6917120 }, // OSM way/213148935 amenity=restaurant
        "Serena Hotel": { lat: 4.0851698, lon: 9.7244146 }, // OSM node/4394643447 tourism=hotel
        "Serena Palace": { lat: 4.0423493, lon: 9.6955611 }, // OSM way/299546498 tourism=hotel
        "Star Land Hotel": { lat: 4.0254408, lon: 9.6940725 }, // OSM way/410002563 tourism=hotel
        "Street into Mission Evangelique vie et paix du Cameroon": { lat: 4.0476578, lon: 9.7632860 }, // OSM node/4413468290 tourism=hotel
        "Street into scolaire bilingue Celine New Town aeroport": { lat: 4.0099569, lon: 9.7362826 }, // OSM node/4413468050 tourism=hotel
        "Street into Wisdom bilingual College": { lat: 4.0089620, lon: 9.7450174 }, // OSM node/4413468057 tourism=hotel
        "Terrase Ndongbong": { lat: 4.0574531, lon: 9.7500991 }, // OSM node/8004931185 tourism=hotel
        "Twin Motel Kansas City Ndogpassi 3": { lat: 3.9974597, lon: 9.7656522 }, // OSM node/4446073909 tourism=motel
        "Vallée des Princes": { lat: 4.0551358, lon: 9.7076272 }, // OSM way/299705922 tourism=hotel
        "Vallée des Rois": { lat: 4.0860389, lon: 9.7620532 }, // OSM way/410036071 tourism=hotel
        "Vénus": { lat: 4.0846478, lon: 9.7556917 }, // OSM node/2558391460 tourism=hotel
        "Vianny’s house": { lat: 4.0544168, lon: 9.7523839 }, // OSM node/5924388985 tourism=guest_house
        "Vital": { lat: 4.0869827, lon: 9.7467503 }, // OSM way/410036801 tourism=hotel
        // --- AJOUTS OVERPASS : INDUSTRIE, ÉNERGIE ET INFRASTRUCTURES (123 lieux) ---
        "Africa Trucks": { lat: 4.0340901, lon: 9.7403531 }, // OSM way/410215668 landuse=industrial
        "Africatrucks": { lat: 4.0334921, lon: 9.7336145 }, // OSM way/410217034 landuse=industrial
        "AGFISA": { lat: 4.1385786, lon: 9.5730722 }, // OSM way/369350441 landuse=industrial
        "Alpicam": { lat: 4.0663628, lon: 9.6524376 }, // OSM way/450559599 landuse=industrial
        "AMT Oil Base": { lat: 4.0137200, lon: 9.6723423 }, // OSM way/230085970 landuse=industrial
        "Apilcam": { lat: 4.0671691, lon: 9.6540506 }, // OSM way/298368791 landuse=industrial
        "Asea Brown Boveri": { lat: 4.0384931, lon: 9.7409412 }, // OSM way/301250100 landuse=industrial
        "Asquini Encorda": { lat: 4.0338234, lon: 9.7365638 }, // OSM way/410217035 landuse=industrial
        "Astral": { lat: 4.0650841, lon: 9.6833126 }, // OSM way/299546908 landuse=industrial
        "Atelier Polyvalent": { lat: 4.0662035, lon: 9.6886250 }, // OSM way/299550362 landuse=industrial
        "ATS Truck Solution": { lat: 4.0567140, lon: 9.6960273 }, // OSM way/410262604 landuse=industrial
        "Azur": { lat: 4.0641460, lon: 9.6849839 }, // OSM way/409990725 landuse=industrial
        "Batoula": { lat: 4.1028456, lon: 9.6231713 }, // OSM way/409954391 landuse=industrial
        "Belgocam": { lat: 4.0947681, lon: 9.6404532 }, // OSM way/456108802 landuse=industrial
        "Brasserie Guinness": { lat: 4.0486476, lon: 9.7428145 }, // OSM way/454535985 landuse=industrial
        "CAFCO SARL": { lat: 4.0924913, lon: 9.6214353 }, // OSM way/364139619 man_made=works
        "CAMACO": { lat: 4.1127040, lon: 9.5941471 }, // OSM way/369132546 landuse=industrial
        "Camco Equipement": { lat: 4.0948620, lon: 9.6401360 }, // OSM way/409961819 landuse=industrial
        "Cameix": { lat: 4.0356928, lon: 9.7299113 }, // OSM way/410218695 landuse=industrial
        "Camerounaise Des Eaux": { lat: 4.1503380, lon: 9.5553993 }, // OSM way/369135959 landuse=industrial
        "Camgaz": { lat: 4.0539303, lon: 9.6964364 }, // OSM way/299539662 landuse=industrial
        "Camlait": { lat: 4.0507404, lon: 9.7482271 }, // OSM way/300194341 landuse=industrial
        "camoco service": { lat: 4.1120015, lon: 9.5980386 }, // OSM way/369091953 landuse=industrial
        "Carrière de sable": { lat: 4.1101356, lon: 9.6018718 }, // OSM way/369132548 landuse=industrial
        "CEB": { lat: 4.0284740, lon: 9.7476667 }, // OSM way/301274276 landuse=industrial
        "Centrale thermique de Logbaba": { lat: 4.0358770, lon: 9.7613273 }, // OSM way/840726196 power=plant
        "Centrale thermique de Logbaba II": { lat: 4.0348973, lon: 9.7627856 }, // OSM way/840726197 power=plant
        "Centrale thermique de Yassa-Dibamba": { lat: 3.9962809, lon: 9.8197187 }, // OSM way/454407399 landuse=industrial
        "Cerima": { lat: 4.0519369, lon: 9.6950847 }, // OSM way/299538560 landuse=industrial
        "Charlise Distrans Sarl": { lat: 4.1094606, lon: 9.5757639 }, // OSM way/369091951 landuse=industrial
        "CHIMICAM": { lat: 4.1332119, lon: 9.5787521 }, // OSM way/369135216 landuse=industrial
        "China Mall ancien CCC": { lat: 4.0350374, lon: 9.7413409 }, // OSM way/410215670 landuse=industrial
        "Cimencam": { lat: 4.0687325, lon: 9.6885410 }, // OSM way/409998033 landuse=industrial
        "CMTS": { lat: 4.0727685, lon: 9.6695933 }, // OSM way/409986005 landuse=industrial
        "Codilait S.A.": { lat: 4.0314565, lon: 9.7681806 }, // OSM way/300394564 landuse=industrial
        "Colgate Palmolive": { lat: 4.0558526, lon: 9.7005255 }, // OSM way/410264047 landuse=industrial
        "Cometal": { lat: 4.0684778, lon: 9.6873057 }, // OSM way/409996370 landuse=industrial
        "Complexe Industriel du Littoral": { lat: 4.0705098, lon: 9.6673632 }, // OSM way/409986838 landuse=industrial
        "Continu Sprint": { lat: 4.0434670, lon: 9.6992594 }, // OSM way/410232052 landuse=industrial
        "CPI(CCIMA)": { lat: 4.1033131, lon: 9.6271786 }, // OSM way/298322623 landuse=industrial
        "Cristal Water": { lat: 4.1028069, lon: 9.5723845 }, // OSM way/369149187 landuse=industrial
        "Dépot Guinness": { lat: 4.0895067, lon: 9.6614511 }, // OSM way/455151305 landuse=industrial
        "Douala International Airport": { lat: 4.0159591, lon: 9.7153711 }, // OSM way/936493148 power=plant
        "ECOGREEN": { lat: 4.0669080, lon: 9.6704682 }, // OSM way/1173995070 landuse=industrial
        "EDDJO Multiservice": { lat: 4.1057261, lon: 9.5732937 }, // OSM way/369132550 landuse=industrial
        "ENEM": { lat: 4.0966150, lon: 9.6375583 }, // OSM way/409957873 landuse=industrial
        "EUROIL": { lat: 4.1604020, lon: 9.5800811 }, // OSM way/369139901 landuse=industrial
        "Fabricalum": { lat: 4.0092794, lon: 9.8733680 }, // OSM node/12737635815 landuse=industrial
        "Fabrique de Carreaux": { lat: 4.0894343, lon: 9.5882978 }, // OSM way/366303934 landuse=industrial
        "Fabrique de parpaings et autres": { lat: 4.1162093, lon: 9.5902024 }, // OSM way/364113990 landuse=industrial
        "Fabrique de pavés": { lat: 4.1054990, lon: 9.6203281 }, // OSM way/409835473 landuse=industrial
        "Fabrique parpaing": { lat: 4.1162628, lon: 9.5892225 }, // OSM way/369091952 landuse=industrial
        "Fimex International": { lat: 4.0939304, lon: 9.6443262 }, // OSM way/409971264 landuse=industrial
        "First African Logistics": { lat: 4.0671759, lon: 9.7119148 }, // OSM way/410044613 landuse=industrial
        "FME gaz": { lat: 4.0664455, lon: 9.6839199 }, // OSM way/409991121 landuse=industrial
        "Fortune Industrie": { lat: 4.0974017, lon: 9.6365562 }, // OSM way/300760837 landuse=industrial
        "G.M.C": { lat: 4.0894710, lon: 9.5876437 }, // OSM way/366303936 landuse=industrial
        "Hysacam": { lat: 4.0377449, lon: 9.7416752 }, // OSM way/410215672 landuse=industrial
        "IBC": { lat: 4.0662536, lon: 9.6881197 }, // OSM way/409992789 landuse=industrial
        "Imprimerie Graphic SARL": { lat: 4.0479624, lon: 9.7004344 }, // OSM way/410237700 landuse=industrial
        "Imprimerie Indigo": { lat: 4.0439784, lon: 9.6964937 }, // OSM way/410232054 landuse=industrial
        "Javina": { lat: 4.0995808, lon: 9.6339974 }, // OSM way/298325040 landuse=industrial
        "Jc Lobe": { lat: 4.1092743, lon: 9.6014007 }, // OSM way/369132552 landuse=industrial
        "Kadji ok food": { lat: 4.1130801, lon: 9.5970966 }, // OSM way/369132554 landuse=industrial
        "Lana Bio Cosmetics": { lat: 4.0981917, lon: 9.6386400 }, // OSM way/409954393 landuse=industrial
        "Libois Meuble Service": { lat: 4.0440529, lon: 9.6969880 }, // OSM way/410232055 landuse=industrial
        "Louis Dreyfus commodites": { lat: 4.0684462, lon: 9.6839179 }, // OSM way/522132102 landuse=industrial
        "Louis Dreyfus Commodities": { lat: 4.0638734, lon: 9.6868262 }, // OSM way/409992790 landuse=industrial
        "Loxea": { lat: 4.0671010, lon: 9.6840626 }, // OSM way/409991832 landuse=industrial
        "Magasin": { lat: 4.0963704, lon: 9.5840592 }, // OSM way/369132558 landuse=industrial
        "Magasin Abandonne": { lat: 4.1028308, lon: 9.5737829 }, // OSM way/369132557 landuse=industrial
        "Mayor": { lat: 4.1001502, lon: 9.6326163 }, // OSM way/300760395 landuse=industrial
        "Mecanik SARL": { lat: 4.0621408, lon: 9.7009649 }, // OSM way/410257556 landuse=industrial
        "Menuiserie de confiance": { lat: 4.1079589, lon: 9.6146196 }, // OSM way/409834686 landuse=industrial
        "Multiprint": { lat: 4.1129592, lon: 9.5927853 }, // OSM way/369132559 landuse=industrial
        "Nestlé": { lat: 4.1049190, lon: 9.6096622 }, // OSM way/409833236 landuse=industrial
        "New foods": { lat: 4.0657641, lon: 9.6817270 }, // OSM way/299551893 landuse=industrial
        "Nittocol": { lat: 4.1060742, lon: 9.6145828 }, // OSM way/409834687 landuse=industrial
        "Nosuca": { lat: 4.1018857, lon: 9.6268795 }, // OSM way/300767917 landuse=industrial
        "OK Foods": { lat: 4.0879439, lon: 9.6642264 }, // OSM way/298436137 landuse=industrial
        "OK Plast Cam": { lat: 4.0653780, lon: 9.6852170 }, // OSM way/409990734 landuse=industrial
        "OLAMCAM": { lat: 4.1345433, lon: 9.5749224 }, // OSM way/369350449 landuse=industrial
        "PALMRAPH": { lat: 4.1315275, lon: 9.5802173 }, // OSM way/369350452 landuse=industrial
        "PAMRAF": { lat: 4.1370950, lon: 9.5773323 }, // OSM way/363177501 landuse=industrial
        "Panzani": { lat: 4.0382933, lon: 9.7332923 }, // OSM way/299930338 landuse=industrial
        "Primo": { lat: 4.0570386, lon: 9.6964157 }, // OSM way/410262606 landuse=industrial
        "Producam S.A.": { lat: 4.1108920, lon: 9.5961990 }, // OSM way/369132570 landuse=industrial
        "Production d'Huile de Palmiste": { lat: 4.0942016, lon: 9.5842268 }, // OSM way/369148782 landuse=industrial
        "Queen Fish Cameroon S.A.": { lat: 4.0634914, lon: 9.7017184 }, // OSM way/410257563 landuse=industrial
        "Rata Petroleum": { lat: 4.0889770, lon: 9.6606343 }, // OSM way/409976533 landuse=industrial
        "SAFCA": { lat: 4.1038644, lon: 9.6093331 }, // OSM way/409833440 landuse=industrial
        "SAGRI": { lat: 4.1324974, lon: 9.5800714 }, // OSM way/369135222 landuse=industrial
        "SAGRI (SOACAM agro industrie)": { lat: 4.1300173, lon: 9.5807123 }, // OSM way/369350454 landuse=industrial
        "Saves SARL": { lat: 4.0980052, lon: 9.6517565 }, // OSM way/298368078 landuse=industrial
        "SICA": { lat: 4.1280753, lon: 9.5823829 }, // OSM way/369132562 landuse=industrial
        "Siencam SARL": { lat: 4.0306702, lon: 9.7536671 }, // OSM way/410018346 landuse=industrial
        "Sincatex S.A.": { lat: 4.0389105, lon: 9.7487033 }, // OSM way/410049781 landuse=industrial
        "SITRAB CAM": { lat: 4.1319785, lon: 9.5938372 }, // OSM way/409825071 landuse=industrial
        "SITRABCAM": { lat: 4.1322646, lon: 9.5928136 }, // OSM way/369125451 landuse=industrial
        "Sitrasel": { lat: 4.0930159, lon: 9.5935471 }, // OSM way/369132564 landuse=industrial
        "Socadis": { lat: 4.1023548, lon: 9.6255965 }, // OSM way/448339754 landuse=industrial
        "Socafer": { lat: 4.0458030, lon: 9.7249074 }, // OSM way/410048062 landuse=industrial
        "Socamat S.A.": { lat: 4.0616896, lon: 9.7009174 }, // OSM way/410257566 landuse=industrial
        "Société AMD Sarl": { lat: 4.1124703, lon: 9.5930910 }, // OSM way/369132568 landuse=industrial
        "Societé Bati Express": { lat: 4.1285961, lon: 9.5808438 }, // OSM way/363191869 landuse=industrial
        "Société Camerounaise de Raffinage": { lat: 4.1001156, lon: 9.6311249 }, // OSM way/448341815 landuse=industrial
        "Société de Développement et d'Exploitation des Productions Animales": { lat: 4.1115018, lon: 9.6453279 }, // OSM way/301576557 man_made=works
        "SOGEA-SATOM": { lat: 4.1116017, lon: 9.6011412 }, // OSM way/369132565 landuse=industrial
        "SOPROICAM": { lat: 4.1518139, lon: 9.5620587 }, // OSM way/369135961 landuse=industrial
        "Soticam": { lat: 4.0679834, lon: 9.6854141 }, // OSM way/409995947 landuse=industrial
        "SOTRADI SA": { lat: 4.1262845, lon: 9.5849833 }, // OSM way/369132566 landuse=industrial
        "Source du Pays": { lat: 4.0671756, lon: 9.6868405 }, // OSM way/299551815 landuse=industrial
        "Starmedium": { lat: 4.1033864, lon: 9.6268545 }, // OSM way/298329016 landuse=industrial
        "Stihl CAMCI": { lat: 4.0574979, lon: 9.7012635 }, // OSM way/410261527 landuse=industrial
        "Sumoca": { lat: 4.0380022, lon: 9.7407513 }, // OSM way/300095088 landuse=industrial
        "TPM S.A": { lat: 4.0598887, lon: 9.7840323 }, // OSM way/59069052 landuse=industrial
        "Tractafric Motors": { lat: 4.0543007, lon: 9.6963632 }, // OSM way/410239594 landuse=industrial
        "Traitement des eaux": { lat: 4.1449833, lon: 9.5557957 }, // OSM way/363171570 landuse=industrial
        "Unité de production de gaz naturel de Ndogpassi": { lat: 4.0191432, lon: 9.7567148 }, // OSM way/457975123 landuse=industrial
        "Usine Cicam": { lat: 4.0459747, lon: 9.7471893 }, // OSM way/454535982 landuse=industrial
        "Usine SIC-CACAO": { lat: 4.0563400, lon: 9.7294125 }, // OSM way/299875500 man_made=works
        "Zone Industrielle": { lat: 4.0660357, lon: 9.6802890 }, // OSM way/229913020 landuse=industrial
        "Zone Industrielle de Bassa": { lat: 4.0310907, lon: 9.7491066 }, // OSM way/936327614 landuse=industrial
        // --- AJOUTS OVERPASS : LIEUX DE CULTE (48 lieux) ---
        "Bethel Baptist Church": { lat: 4.1104064, lon: 9.6257116 }, // OSM node/11295889269 amenity=place_of_worship
        "Cathédrale St. Pierre et St. Paul": { lat: 4.0442451, lon: 9.6926376 }, // OSM way/212641141 amenity=place_of_worship
        "Chapelle de l'EELC Douala Rédemption": { lat: 4.0132915, lon: 9.7310393 }, // OSM node/5269281523 amenity=place_of_worship
        "chez les Nguefack cmci": { lat: 4.0688848, lon: 9.7215989 }, // OSM node/14413757601 amenity=place_of_worship
        "EEC": { lat: 4.0822874, lon: 9.7741939 }, // OSM way/300427345 amenity=place_of_worship
        "Eglise Adventiste": { lat: 4.0373767, lon: 9.6935052 }, // OSM node/967892144 amenity=place_of_worship
        "Eglise Baptiste du Cameroun": { lat: 4.1381067, lon: 9.5919405 }, // OSM way/368973946 amenity=place_of_worship
        "Eglise Catholique Omnisport": { lat: 4.0509403, lon: 9.7185459 }, // OSM way/299769856 amenity=place_of_worship
        "Eglise de SABBAT": { lat: 4.1534092, lon: 9.5590224 }, // OSM way/368974976 amenity=place_of_worship
        "Église de washington": { lat: 4.0824999, lon: 9.6516158 }, // OSM node/4444144972 amenity=place_of_worship
        "Église du 7e jour": { lat: 4.0712571, lon: 9.6596735 }, // OSM node/4444144985 amenity=place_of_worship
        "Eglise Evangelique du Cameroon": { lat: 4.0348410, lon: 9.7748053 }, // OSM node/4415137589 amenity=place_of_worship
        "Eglise GOSPEL": { lat: 4.1111091, lon: 9.6316986 }, // OSM node/4472464056 amenity=place_of_worship
        "Église locale Nazareth": { lat: 4.0689932, lon: 9.7111234 }, // OSM way/454357965 amenity=place_of_worship
        "Eglise PCC": { lat: 4.0928639, lon: 9.7441088 }, // OSM way/300094840 amenity=place_of_worship
        "Eglise Presbytérienne Camerounaise": { lat: 4.1521123, lon: 9.5582973 }, // OSM way/363166487 amenity=place_of_worship
        "Eglise protestante du Cameroun": { lat: 4.0979952, lon: 9.7435736 }, // OSM way/300106570 amenity=place_of_worship
        "Église Saint-Constantin et Sainte-Hélène": { lat: 4.0432339, lon: 9.7069134 }, // OSM way/299613443 amenity=place_of_worship
        "Emmanuel Church": { lat: 4.0621559, lon: 9.6541549 }, // OSM node/4468111258 amenity=place_of_worship
        "ENEO": { lat: 4.0378636, lon: 9.6925122 }, // OSM node/4181682789 amenity=place_of_worship
        "\"EPC, Eglise Presbyterienne du Cameroun\"": { lat: 4.0921766, lon: 9.7596488 }, // OSM way/300372643 amenity=place_of_worship
        "Evangelical Presbyterian Church": { lat: 4.0331556, lon: 9.7818058 }, // OSM way/301372956 amenity=place_of_worship
        "Exeding grace 2014": { lat: 4.1253319, lon: 9.5846556 }, // OSM way/364210294 amenity=place_of_worship
        "Jéhova": { lat: 4.0921812, lon: 9.7574427 }, // OSM way/300309584 amenity=place_of_worship
        "Jehovah's Witnesses Church": { lat: 4.1024117, lon: 9.6365875 }, // OSM way/298323157 amenity=place_of_worship
        "Jehovah Witness Church": { lat: 3.9942197, lon: 9.7623142 }, // OSM node/4446073965 amenity=place_of_worship
        "Kenny Ship Ministry": { lat: 4.1123641, lon: 9.5979398 }, // OSM way/368973468 amenity=place_of_worship
        "Kingdom Word Church": { lat: 4.1018203, lon: 9.7362194 }, // OSM node/8401975717 amenity=place_of_worship
        "Maison des Témoins de Jehovah": { lat: 4.0813261, lon: 9.7785317 }, // OSM way/441137899 amenity=place_of_worship
        "Mission plein evangile du Cameroun": { lat: 4.1160397, lon: 9.6660141 }, // OSM node/4437477634 amenity=place_of_worship
        "Mosque Ndobo": { lat: 4.1013379, lon: 9.6456453 }, // OSM way/298313809 amenity=place_of_worship
        "Mosquée Bilal": { lat: 4.0130358, lon: 9.7221251 }, // OSM node/13998605186 amenity=place_of_worship
        "Mosquée Centrale": { lat: 4.0370561, lon: 9.7045540 }, // OSM way/454491416 amenity=place_of_worship
        "Mosquée Fadil": { lat: 4.0362325, lon: 9.7407469 }, // OSM way/457498252 amenity=place_of_worship
        "Native baptist church": { lat: 4.0521902, lon: 9.7371797 }, // OSM node/4463531510 amenity=place_of_worship
        "Notre Dame des 7 Douleurs": { lat: 4.0318049, lon: 9.7176516 }, // OSM way/299769009 amenity=place_of_worship
        "Orthodox church": { lat: 4.0881361, lon: 9.6608556 }, // OSM node/4740267421 amenity=place_of_worship
        "Paroisse Saint Michel": { lat: 4.1426714, lon: 9.5913426 }, // OSM way/363286114 amenity=place_of_worship
        "Puissance de grace": { lat: 4.1089416, lon: 9.6361624 }, // OSM node/4472440865 amenity=place_of_worship
        "Saint Gregory the Great parish": { lat: 4.1012258, lon: 9.6339397 }, // OSM way/298311150 amenity=place_of_worship
        "Salle de Royaume de Temoins de Jehovah": { lat: 4.0705878, lon: 9.6635836 }, // OSM way/298446514 amenity=place_of_worship
        "Salle du Royaume": { lat: 4.0143978, lon: 9.7492325 }, // OSM way/300199565 amenity=place_of_worship
        "Témoins De Jéhovah": { lat: 4.0718576, lon: 9.7174235 }, // OSM node/4397257011 amenity=place_of_worship
        "Temple du Centenaire": { lat: 4.0507260, lon: 9.6920642 }, // OSM way/299539066 amenity=place_of_worship
        "The true Church of God Cameroon": { lat: 4.1031738, lon: 9.6304261 }, // OSM way/298310888 amenity=place_of_worship
        "True Church of God": { lat: 4.0826269, lon: 9.7843135 }, // OSM way/300468579 amenity=place_of_worship
        "Union Baptiste Cameroun": { lat: 4.1555636, lon: 9.6118216 }, // OSM way/363275463 amenity=place_of_worship
        "Zion Baptist Church": { lat: 4.0880090, lon: 9.6544993 }, // OSM node/4444144976 amenity=place_of_worship
        // --- AJOUTS OVERPASS : QUARTIERS ET LOCALITÉS (167 lieux) ---
        "Akwa": { lat: 4.0525440, lon: 9.6963304 }, // OSM node/401736801 place=suburb
        "Ancien Aéroport": { lat: 4.0147686, lon: 9.7076900 }, // OSM node/957643674 place=suburb
        "Ancien Dalip": { lat: 4.0460192, lon: 9.6986773 }, // OSM node/4524645706 place=locality
        "Ange Raphael": { lat: 4.0225624, lon: 9.7017512 }, // OSM node/5120947747 place=neighbourhood
        "Babylone": { lat: 4.0261148, lon: 9.7085218 }, // OSM node/957643671 place=suburb
        "Bali": { lat: 4.0399946, lon: 9.6930482 }, // OSM node/923991867 place=suburb
        "Bangue": { lat: 4.1056394, lon: 9.7528416 }, // OSM node/923991887 place=suburb
        "Bayis": { lat: 4.1116212, lon: 9.8152313 }, // OSM node/923991878 place=suburb
        "Beedi": { lat: 4.0611714, lon: 9.7662924 }, // OSM node/732125844 place=suburb
        "Bépanda": { lat: 4.0565417, lon: 9.7227206 }, // OSM node/732146009 place=suburb
        "Bepele": { lat: 4.1058985, lon: 9.6223042 }, // OSM node/3678533599 place=suburb
        "Besseke": { lat: 4.0726387, lon: 9.6804632 }, // OSM node/923991875 place=suburb
        "Billonguè": { lat: 4.0091301, lon: 9.7410398 }, // OSM node/14086326993 place=locality
        "Bois des Singes": { lat: 4.0080364, lon: 9.7079395 }, // OSM node/923991897 place=suburb
        "Bojongo": { lat: 4.0866081, lon: 9.6190381 }, // OSM node/4476903210 place=suburb
        "Bomkoul": { lat: 4.0949123, lon: 9.8026592 }, // OSM node/923991876 place=suburb
        "Bonaberi": { lat: 4.0822098, lon: 9.6649718 }, // OSM node/331132274 place=suburb
        "Bonadiwoto": { lat: 4.0161627, lon: 9.7217454 }, // OSM node/732146578 place=suburb
        "Bonadouma": { lat: 4.0287340, lon: 9.6998938 }, // OSM node/923991911 place=suburb
        "Bonadouma II": { lat: 4.0190947, lon: 9.7011987 }, // OSM node/732130535 place=suburb
        "Bonadoumbe": { lat: 4.0230872, lon: 9.6988735 }, // OSM node/923991881 place=suburb
        "Bonajinje": { lat: 4.0654728, lon: 9.7130541 }, // OSM node/923991886 place=suburb
        "Bonamatoumbe": { lat: 4.0952147, lon: 9.6711081 }, // OSM node/732136620 place=suburb
        "Bonambape": { lat: 4.0762703, lon: 9.6755731 }, // OSM node/732128440 place=suburb
        "Bonaminkano": { lat: 4.0820341, lon: 9.6755490 }, // OSM node/732125901 place=suburb
        "Bonamouang": { lat: 4.0829325, lon: 9.7216240 }, // OSM node/732136832 place=suburb
        "Bonamoudourou": { lat: 4.0618500, lon: 9.7175800 }, // OSM node/732139144 place=suburb
        "Bonamoussadi": { lat: 4.0943540, lon: 9.7393663 }, // OSM node/923991898 place=suburb
        "Bonamoussongo": { lat: 4.0717211, lon: 9.7254947 }, // OSM node/923991882 place=suburb
        "Bonamouti": { lat: 4.0717537, lon: 9.7144253 }, // OSM node/732147509 place=suburb
        "Bonangang": { lat: 4.1056467, lon: 9.7445050 }, // OSM node/923991883 place=suburb
        "Bonanjo": { lat: 4.0430240, lon: 9.6864962 }, // OSM node/923991868 place=suburb
        "Bonanloka": { lat: 4.0139573, lon: 9.7327861 }, // OSM node/732147399 place=suburb
        "Bonantone": { lat: 4.0618085, lon: 9.7075205 }, // OSM node/732129969 place=suburb
        "Bonapriso": { lat: 4.0256151, lon: 9.6930153 }, // OSM node/923991909 place=suburb
        "Bonateki": { lat: 4.0703304, lon: 9.7175548 }, // OSM node/4511232654 place=suburb
        "Bonatene": { lat: 4.0657787, lon: 9.7076223 }, // OSM node/923991870 place=suburb
        "Bonendale 1": { lat: 4.1122222, lon: 9.6375552 }, // OSM node/732124800 place=suburb
        "Bonendale 2": { lat: 4.1164184, lon: 9.6544209 }, // OSM node/732150309 place=suburb
        "Bonewonda": { lat: 4.0755225, lon: 9.7190991 }, // OSM node/923991903 place=suburb
        "Brazzaville": { lat: 4.0233735, lon: 9.7292726 }, // OSM node/923991880 place=suburb
        "Camp Yabassi": { lat: 4.0431861, lon: 9.7092426 }, // OSM node/923991889 place=suburb
        "Carrefour 3 Baham": { lat: 4.0698676, lon: 9.7267781 }, // OSM node/732145546 place=locality
        "Carrefour Alhadji": { lat: 4.0687563, lon: 9.6563890 }, // OSM node/4440835989 place=locality
        "Carrefour Alphonse": { lat: 4.0004064, lon: 9.7644208 }, // OSM node/4446073899 place=locality
        "Carrefour Amacam": { lat: 4.0525611, lon: 9.6953681 }, // OSM node/4475338356 place=locality
        "Carrefour Andem": { lat: 4.0869015, lon: 9.7654453 }, // OSM node/4475338357 place=locality
        "Carrefour Basson": { lat: 4.0807626, lon: 9.7716482 }, // OSM node/4535658529 place=locality
        "Carrefour Block 7": { lat: 4.0775048, lon: 9.6596847 }, // OSM node/732131648 place=locality
        "Carrefour Bonabassem": { lat: 4.0710983, lon: 9.7187862 }, // OSM node/732123988 place=locality
        "Carrefour Casino": { lat: 4.0335372, lon: 9.7190464 }, // OSM node/732151944 place=locality
        "Carrefour Casmando": { lat: 4.0698297, lon: 9.7293801 }, // OSM node/732123979 place=locality
        "Carrefour CCC": { lat: 4.0335557, lon: 9.7402439 }, // OSM node/4475442047 place=locality
        "Carrefour Chico": { lat: 4.0704557, lon: 9.6532568 }, // OSM node/4440835283 place=locality
        "Carrefour de Garage": { lat: 4.0718958, lon: 9.6747529 }, // OSM node/4444155071 place=locality
        "Carrefour de l'Air": { lat: 4.0198627, lon: 9.7011758 }, // OSM node/4536692524 place=locality
        "Carrefour Dernier Poteau": { lat: 4.0379173, lon: 9.7204324 }, // OSM node/4510498738 place=locality
        "Carrefour des ruelles": { lat: 4.0652754, lon: 9.7209836 }, // OSM node/7017133446 place=locality
        "Carrefour Deux Eglises": { lat: 4.0429040, lon: 9.7062184 }, // OSM node/4524773841 place=locality
        "Carrefour Eto'o": { lat: 4.0870560, lon: 9.7438087 }, // OSM node/4475338358 place=locality
        "Carrefour Etoo": { lat: 4.0870735, lon: 9.7440198 }, // OSM node/6715387486 place=locality
        "Carrefour Express": { lat: 4.0827223, lon: 9.7655549 }, // OSM node/732144599 place=locality
        "Carrefour Fraternité": { lat: 4.0647772, lon: 9.7293484 }, // OSM node/4402797212 place=locality
        "Carrefour Garden logbaba": { lat: 4.0341274, lon: 9.7644680 }, // OSM node/4414657922 place=locality
        "Carrefour grand towoh": { lat: 4.1139168, lon: 9.6312480 }, // OSM node/4472464059 place=locality
        "Carrefour KM": { lat: 4.0995735, lon: 9.7410248 }, // OSM node/4332399882 place=locality
        "Carrefour La Manne": { lat: 4.0488517, lon: 9.6903877 }, // OSM node/3048151562 place=locality
        "Carrefour Lycée de Makepe": { lat: 4.0826317, lon: 9.7570327 }, // OSM node/732138735 place=locality
        "Carrefour Menoserie": { lat: 4.0854609, lon: 9.7684108 }, // OSM node/4475338359 place=locality
        "Carrefour Ndokoti": { lat: 4.0437742, lon: 9.7431494 }, // OSM node/732151028 place=locality
        "Carrefour Nelson Mandela": { lat: 4.0118142, lon: 9.7322941 }, // OSM node/3872384676 place=locality
        "Carrefour Ngann Yonn": { lat: 4.0863360, lon: 9.7694872 }, // OSM node/732122660 place=locality
        "Carrefour Patrick Boma": { lat: 4.0785777, lon: 9.7454278 }, // OSM node/4475338360 place=locality
        "Carrefour Safari": { lat: 4.0769011, lon: 9.7306438 }, // OSM node/4397257003 place=locality
        "Carrefour Saint Nicolas": { lat: 4.0203234, lon: 9.7614781 }, // OSM node/13915099035 place=locality
        "Carrefour Santa Barbara": { lat: 4.0843131, lon: 9.7410897 }, // OSM node/4475338361 place=locality
        "Carrefour Soudanaise": { lat: 4.0480479, lon: 9.6942565 }, // OSM node/4523351570 place=locality
        "Carrefour Tiff": { lat: 4.0445701, lon: 9.6975318 }, // OSM node/4524645711 place=locality
        "Carrefour Tonnerre": { lat: 4.0721007, lon: 9.7268416 }, // OSM node/732127935 place=locality
        "Carrefour Tunnel Logbaba": { lat: 4.0357113, lon: 9.7519975 }, // OSM node/732119045 place=locality
        "Carrefour Yassa": { lat: 4.0006054, lon: 9.8053236 }, // OSM node/4475125966 place=locality
        "Carrefour Yoro Joss": { lat: 4.0968511, lon: 9.7410348 }, // OSM node/4475338362 place=locality
        "Chefferie Ndoghem": { lat: 4.0511556, lon: 9.7385348 }, // OSM node/4416224634 place=locality
        "Chefferie Traditionnelle Nyalla": { lat: 4.0343532, lon: 9.7735053 }, // OSM node/4414657926 place=locality
        "Cité Des Palmiers": { lat: 4.0542657, lon: 9.7640556 }, // OSM node/732147708 place=suburb
        "Cité SIC": { lat: 4.0539142, lon: 9.7307181 }, // OSM node/1315046994 place=suburb
        "Club Nautique Marina 2000": { lat: 4.0065209, lon: 9.7016367 }, // OSM node/3048201789 place=locality
        "Congo": { lat: 4.0373892, lon: 9.7053201 }, // OSM node/923991902 place=suburb
        "Denver": { lat: 4.0915045, lon: 9.7323226 }, // OSM node/1110299419 place=suburb
        "Didom II": { lat: 4.0141502, lon: 9.7430749 }, // OSM node/957643686 place=suburb
        "Domaine Universitaire": { lat: 4.0596227, lon: 9.7401261 }, // OSM node/923991907 place=suburb
        "Douala Bar": { lat: 4.0473669, lon: 9.6997670 }, // OSM node/4535780623 place=locality
        "Enclave de Souelaba-Mbiako": { lat: 3.7088793, lon: 9.6427541 }, // OSM relation/14090272 place=locality
        "Feu Rouge Bessengué": { lat: 4.0591545, lon: 9.7112817 }, // OSM node/4511233082 place=locality
        "Garde-fou": { lat: 4.0301577, lon: 9.7233562 }, // OSM node/13064198478 place=locality
        "Grand Hangar": { lat: 4.0802347, lon: 9.6626969 }, // OSM node/732131207 place=locality
        "Kambo": { lat: 4.0236763, lon: 9.7941289 }, // OSM node/923991892 place=suburb
        "KM 6": { lat: 4.0379991, lon: 9.7206786 }, // OSM node/923991910 place=suburb
        "Koto": { lat: 4.1003794, lon: 9.7555747 }, // OSM node/732145852 place=suburb
        "Koumassi": { lat: 4.0357924, lon: 9.6932786 }, // OSM node/923991872 place=suburb
        "Lobe": { lat: 4.0990957, lon: 9.6554455 }, // OSM node/5790027484 place=suburb
        "Logbessou I": { lat: 4.0844731, lon: 9.7842289 }, // OSM node/923991895 place=suburb
        "Logbessou II": { lat: 4.0810919, lon: 9.7970314 }, // OSM node/923991905 place=suburb
        "Logpom": { lat: 4.0769067, lon: 9.7711838 }, // OSM node/732147906 place=suburb
        "Mabanda": { lat: 4.0706087, lon: 9.6573311 }, // OSM node/5764157778 place=suburb
        "Madagascar": { lat: 4.0336510, lon: 9.7360237 }, // OSM node/923991901 place=suburb
        "Makepe II Bonamoussadi": { lat: 4.0826348, lon: 9.7545100 }, // OSM node/923991877 place=suburb
        "Makepe II Yonyong": { lat: 4.0671936, lon: 9.7308224 }, // OSM node/923991869 place=suburb
        "Malangue": { lat: 4.0684699, lon: 9.7613769 }, // OSM node/923991885 place=suburb
        "Mbanga Bakoko": { lat: 4.0070341, lon: 9.7992035 }, // OSM node/2460695366 place=suburb
        "Ndobo": { lat: 4.1018152, lon: 9.6360158 }, // OSM node/732120179 place=suburb
        "Ndogbati": { lat: 4.0495046, lon: 9.7236832 }, // OSM node/732119292 place=suburb
        "Ndogbong": { lat: 4.0644714, lon: 9.7521285 }, // OSM node/923991899 place=suburb
        "Ndogmbe": { lat: 4.0349769, lon: 9.7529055 }, // OSM node/732123677 place=suburb
        "Ndogpassi III": { lat: 4.0100854, lon: 9.7566698 }, // OSM node/1168413580 place=suburb
        "Ndogsimbi": { lat: 4.0404139, lon: 9.7311528 }, // OSM node/923991865 place=suburb
        "Ndokoti": { lat: 4.0434344, lon: 9.7436776 }, // OSM node/732123798 place=suburb
        "New Bell": { lat: 4.0314849, lon: 9.7057582 }, // OSM node/732152105 place=suburb
        "New Deido": { lat: 4.0594866, lon: 9.7146748 }, // OSM node/923991908 place=suburb
        "Ngangue": { lat: 4.0207674, lon: 9.7068203 }, // OSM node/732123651 place=suburb
        "Ngwele": { lat: 4.0911188, lon: 9.6505071 }, // OSM node/4476903211 place=suburb
        "Nkolminta": { lat: 4.0372098, lon: 9.7260913 }, // OSM node/732134565 place=suburb
        "Nkololoun": { lat: 4.0334598, lon: 9.7195305 }, // OSM node/923991894 place=suburb
        "Nkomba": { lat: 4.0715713, lon: 9.6733797 }, // OSM node/732125745 place=suburb
        "Nouvel Aéroport": { lat: 4.0110463, lon: 9.7211998 }, // OSM node/957643666 place=suburb
        "Nyalla Bassa": { lat: 4.0334103, lon: 9.7744243 }, // OSM node/923991904 place=suburb
        "Nyalla Etrangers": { lat: 4.0328835, lon: 9.7887296 }, // OSM node/923991890 place=locality
        "Nylon": { lat: 4.0282399, lon: 9.7307532 }, // OSM node/923991896 place=suburb
        "Oyak": { lat: 4.0266304, lon: 9.7397861 }, // OSM node/957643660 place=suburb
        "Pindo": { lat: 4.0596128, lon: 9.7839646 }, // OSM node/923991873 place=suburb
        "PK8": { lat: 4.0470063, lon: 9.7578107 }, // OSM node/4536300076 place=locality
        "Place Armée de l'Air": { lat: 4.0167536, lon: 9.7067233 }, // OSM node/3048151563 place=locality
        "Place du Défilé": { lat: 4.0274647, lon: 9.6868822 }, // OSM node/3048151565 place=locality
        "Place du Président Ahmadou Ahidjo": { lat: 4.0429435, lon: 9.7029159 }, // OSM node/3048151566 place=locality
        "Pointe Docteur": { lat: 4.0156080, lon: 9.6579378 }, // OSM node/3208654074 place=locality
        "Pointe Olga": { lat: 3.9707303, lon: 9.6242702 }, // OSM node/208513860 place=locality
        "Pont Noir": { lat: 4.0147817, lon: 9.7353613 }, // OSM node/4509698478 place=locality
        "Quatre étages": { lat: 4.0932069, lon: 9.6584668 }, // OSM node/4367345390 place=locality
        "Rhône Poulenc Maképé": { lat: 4.0846865, lon: 9.7552894 }, // OSM node/2993809802 place=locality
        "Rond Point 4": { lat: 4.0605870, lon: 9.7032085 }, // OSM node/3048151567 place=locality
        "Rond Point BP Cité": { lat: 4.0473420, lon: 9.7284180 }, // OSM node/4420372058 place=locality
        "Rond Point Colonel Ndi": { lat: 4.0532046, lon: 9.7725904 }, // OSM node/732153699 place=locality
        "Rond-Point de Deido": { lat: 4.0640884, lon: 9.7067837 }, // OSM node/3048151568 place=locality
        "Rond point Palais de justice Ndokoti": { lat: 4.0461176, lon: 9.7445738 }, // OSM node/4416224616 place=locality
        "Rondpoint 1 to 1": { lat: 4.0718178, lon: 9.7281481 }, // OSM node/4402797224 place=locality
        "Rondpoint Américaine": { lat: 4.0673906, lon: 9.7249885 }, // OSM node/4402797207 place=locality
        "Rondpoint Bépanda Ambiance": { lat: 4.0623683, lon: 9.7298948 }, // OSM node/4402797211 place=locality
        "Rondpoint Bépanda An 2000": { lat: 4.0658704, lon: 9.7235112 }, // OSM node/4402797203 place=locality
        "Rondpoint Bon Fils": { lat: 4.0598634, lon: 9.7251192 }, // OSM node/4463474933 place=locality
        "Rondpoint Boulangerie de la Paix": { lat: 4.0666653, lon: 9.7292587 }, // OSM node/4402797214 place=locality
        "Rondpoint Dakar": { lat: 4.0253489, lon: 9.7351710 }, // OSM node/3075654044 place=locality
        "Rondpoint Double Bar": { lat: 4.0727484, lon: 9.7248084 }, // OSM node/4402797226 place=locality
        "Rondpoint Ecole Publique": { lat: 4.0646447, lon: 9.7146459 }, // OSM node/4402519339 place=locality
        "Rondpoint Le Pauvre": { lat: 4.0667726, lon: 9.7242414 }, // OSM node/4402797206 place=locality
        "Rondpoint Lycée Bépanda": { lat: 4.0703526, lon: 9.7243810 }, // OSM node/4402797227 place=locality
        "Rondpoint OK Pressing": { lat: 4.0667738, lon: 9.7259241 }, // OSM node/4402797220 place=locality
        "Rondpoint Omnisport": { lat: 4.0495733, lon: 9.7184212 }, // OSM node/4419001726 place=locality
        "Rondpoint Sans Kalicon": { lat: 4.0666983, lon: 9.7279551 }, // OSM node/4402797219 place=locality
        "Shell Village": { lat: 4.0091257, lon: 9.7410425 }, // OSM node/13068545683 place=locality
        "Sodiko": { lat: 4.0977440, lon: 9.6623609 }, // OSM node/732131868 place=suburb
        "Songbikako": { lat: 4.0456961, lon: 9.7681459 }, // OSM node/732145775 place=suburb
        "Vallée Bessengué": { lat: 4.0526728, lon: 9.7052693 }, // OSM node/732126683 place=suburb
        "Village": { lat: 4.0117740, lon: 9.7294207 }, // OSM node/1315048700 place=suburb
        "Washington": { lat: 4.0842012, lon: 9.6534023 }, // OSM node/4538130407 place=suburb
        "Yassa": { lat: 3.9913253, lon: 9.8103803 }, // OSM node/923991900 place=suburb
        "Youpwe": { lat: 4.0105092, lon: 9.6996140 }, // OSM node/923991871 place=suburb
        "Zusa Bassa": { lat: 4.1050886, lon: 9.8091756 }, // OSM node/923991891 place=suburb
        // --- AJOUTS OVERPASS : RESTAURATION ET ALIMENTATION (77 lieux) ---
        "Alfarado": { lat: 4.0982699, lon: 9.6429708 }, // OSM way/298313487 amenity=restaurant
        "Auberge Anita bar": { lat: 4.0955834, lon: 9.7728480 }, // OSM way/545011048 amenity=restaurant
        "Bar- Café faith Mambanda": { lat: 4.0737030, lon: 9.6660154 }, // OSM way/299457999 amenity=cafe
        "BISTRO ET GRILLADE": { lat: 4.0447208, lon: 9.6869056 }, // OSM node/13512397686 amenity=restaurant
        "BM makepe": { lat: 4.0809592, lon: 9.7553171 }, // OSM node/3675363236 amenity=restaurant
        "Cafe- Resto": { lat: 4.0741605, lon: 9.6654613 }, // OSM node/4442370296 amenity=cafe
        "Chez Caly": { lat: 4.0192854, lon: 9.7049183 }, // OSM node/8397645318 amenity=restaurant
        "Chez Marco": { lat: 4.0895808, lon: 9.7374257 }, // OSM node/12752640580 amenity=restaurant
        "Cofee House": { lat: 4.0550238, lon: 9.6984002 }, // OSM way/455843688 amenity=cafe
        "Complexe la CHALICE": { lat: 4.0922171, lon: 9.5819050 }, // OSM way/363948214 amenity=restaurant
        "Cyber Cafe Computer Age": { lat: 4.0711338, lon: 9.6662951 }, // OSM way/299464565 amenity=cafe
        "Cyber Cafe Koumba": { lat: 4.0710642, lon: 9.6696340 }, // OSM node/4444155062 amenity=cafe
        "Diet santé": { lat: 4.0404960, lon: 9.6942367 }, // OSM node/4620585791 amenity=restaurant
        "Divine la Grace": { lat: 4.0853365, lon: 9.6667166 }, // OSM way/299455309 amenity=restaurant
        "Eden Food": { lat: 4.0484549, lon: 9.6997091 }, // OSM node/11262837307 amenity=restaurant
        "Fish Barbeque": { lat: 4.0385471, lon: 9.6952612 }, // OSM node/5802361753 amenity=restaurant
        "Friend Foods": { lat: 4.0929306, lon: 9.7413185 }, // OSM node/8554803217 amenity=restaurant
        "GMAIA Restaurant": { lat: 4.0824962, lon: 9.6681016 }, // OSM node/8520165117 amenity=restaurant
        "Greed&Garden": { lat: 4.0044516, lon: 9.8102706 }, // OSM node/8397798817 amenity=restaurant
        "Holywood Bar restaurant Garage": { lat: 4.0712001, lon: 9.6729524 }, // OSM node/4444155070 amenity=restaurant
        "Internet Cafe": { lat: 4.0872850, lon: 9.6649933 }, // OSM node/4449200636 amenity=cafe
        "JC Rôtisserie": { lat: 4.0920469, lon: 9.7412342 }, // OSM way/300094637 amenity=restaurant
        "JOMIDI": { lat: 4.0562393, lon: 9.7474133 }, // OSM node/6634413285 amenity=restaurant
        "K-Fast": { lat: 4.0708938, lon: 9.6837212 }, // OSM node/7713307003 amenity=fast_food
        "KMC": { lat: 4.0667474, lon: 9.7093244 }, // OSM node/8554051017 amenity=fast_food
        "L'atelier": { lat: 4.0174839, lon: 9.7058627 }, // OSM node/8379103326 amenity=restaurant
        "La Baleine": { lat: 4.0490276, lon: 9.6965420 }, // OSM node/4543647558 amenity=restaurant
        "La Baleine Bleue": { lat: 4.0247918, lon: 9.6678595 }, // OSM node/8400693117 amenity=restaurant
        "La Bodega": { lat: 4.0899545, lon: 9.7389075 }, // OSM node/12753155344 amenity=fast_food
        "La Congolaise": { lat: 4.0197555, lon: 9.7015018 }, // OSM node/8390354817 amenity=restaurant
        "La cour Suprême": { lat: 4.0771775, lon: 9.7506213 }, // OSM node/3675332249 amenity=restaurant
        "La Fourchette d'Or": { lat: 3.9997424, lon: 9.8029447 }, // OSM node/12737643192 amenity=restaurant
        "La Ruche": { lat: 4.0443249, lon: 9.6870178 }, // OSM node/10773230206 amenity=restaurant
        "Le Bistrot": { lat: 4.0504309, lon: 9.6955068 }, // OSM node/4523351561 amenity=restaurant
        "Le Keurtis": { lat: 4.0274556, lon: 9.6989838 }, // OSM node/4052923948 amenity=fast_food
        "Le Ndomba": { lat: 4.0853837, lon: 9.7746875 }, // OSM node/14011057507 amenity=restaurant
        "Le Palais": { lat: 4.0433187, lon: 9.6871406 }, // OSM node/4405423045 amenity=restaurant
        "Le Paqubot": { lat: 4.0247025, lon: 9.6682633 }, // OSM node/4609614102 amenity=restaurant
        "Le Paquebot": { lat: 4.0235182, lon: 9.6687228 }, // OSM node/4611959289 amenity=restaurant
        "Le Pekin Plus": { lat: 4.0267395, lon: 9.6999826 }, // OSM way/410002562 amenity=restaurant
        "le Pouc'Key": { lat: 4.0828679, lon: 9.7463115 }, // OSM node/1110840457 amenity=restaurant
        "Le Spoon": { lat: 4.0471675, lon: 9.6936603 }, // OSM node/4527096454 amenity=restaurant
        "Le Tournebroche": { lat: 4.0500764, lon: 9.6953218 }, // OSM node/4523351560 amenity=restaurant
        "Les Merveilles Plus": { lat: 4.0274835, lon: 9.7034407 }, // OSM node/12750500827 amenity=restaurant
        "Les Palétuviers": { lat: 4.0760624, lon: 9.6849369 }, // OSM node/8544755917 amenity=restaurant
        "LMD": { lat: 4.0488899, lon: 9.6968451 }, // OSM node/4543647559 amenity=restaurant
        "maison solaire": { lat: 4.0813952, lon: 9.7513446 }, // OSM node/4382170130 amenity=restaurant
        "Majestic": { lat: 4.0834454, lon: 9.7457927 }, // OSM node/1110772375 amenity=restaurant
        "Makala party": { lat: 4.0755936, lon: 9.7172991 }, // OSM node/5303582624 amenity=fast_food
        "Mama Africa": { lat: 4.0457511, lon: 9.6951176 }, // OSM node/10212482817 amenity=restaurant
        "Mama mia Lounge": { lat: 4.0243566, lon: 9.6978529 }, // OSM node/8458883920 amenity=restaurant
        "Mediterranée": { lat: 4.0498279, lon: 9.6946710 }, // OSM node/1128280098 amenity=restaurant
        "Monogram": { lat: 4.0154485, lon: 9.7277605 }, // OSM node/13252620806 amenity=restaurant
        "Nors Seafood Restaurant": { lat: 4.0882652, lon: 9.7519453 }, // OSM node/12855549739 amenity=restaurant
        "O'GoodFood": { lat: 4.0368186, lon: 9.6907659 }, // OSM node/13205154914 amenity=fast_food
        "O’porc": { lat: 4.0922515, lon: 9.7470890 }, // OSM node/8397613517 amenity=restaurant
        "Okinawa": { lat: 4.0252267, lon: 9.6954138 }, // OSM way/299538637 amenity=restaurant
        "Poisson braisé Laquintini": { lat: 4.0478982, lon: 9.7005530 }, // OSM node/8119349517 amenity=restaurant
        "Réfectoire Ucac-Icam": { lat: 3.9705357, lon: 9.7916181 }, // OSM way/855780466 amenity=restaurant
        "Restaurant de Rue": { lat: 4.0485102, lon: 9.7009067 }, // OSM node/4356028296 amenity=restaurant
        "Restaurant LAURA": { lat: 4.0656770, lon: 9.7423217 }, // OSM node/4778493230 amenity=restaurant
        "Restaurant Moderne": { lat: 4.0471498, lon: 9.7285741 }, // OSM way/299827045 amenity=restaurant
        "Restaurant queen delice": { lat: 3.9688310, lon: 9.7903033 }, // OSM node/7132268630 amenity=restaurant
        "restaurant toton samy": { lat: 4.0677120, lon: 9.7102164 }, // OSM node/4393873411 amenity=restaurant
        "restauration Book Shop": { lat: 4.0985199, lon: 9.6438739 }, // OSM node/4472439393 amenity=restaurant
        "Safari": { lat: 4.0442181, lon: 9.6872803 }, // OSM way/299544766 amenity=restaurant
        "Salle de fête": { lat: 4.0867614, lon: 9.7348627 }, // OSM node/12752425437 amenity=restaurant
        "SERVICE PLUS": { lat: 4.0538016, lon: 9.7015753 }, // OSM way/435924961 amenity=restaurant
        "T-Point Café": { lat: 4.0137014, lon: 9.7173177 }, // OSM node/13956377193 amenity=cafe
        "Tchop Space": { lat: 4.0896321, lon: 9.7371223 }, // OSM node/12752670764 amenity=restaurant
        "Thai restaurant": { lat: 4.0231756, lon: 9.6981110 }, // OSM node/4620216989 amenity=restaurant
        "The Mouth Garden": { lat: 4.0812010, lon: 9.6694593 }, // OSM node/10805378505 amenity=restaurant
        "The Sky Lounge and Restaurant": { lat: 4.0495113, lon: 9.6950244 }, // OSM node/11415711247 amenity=restaurant
        "TonTon Samy": { lat: 4.0690578, lon: 9.7087255 }, // OSM node/1110849962 amenity=restaurant
        "Tourne dos Bonanjo": { lat: 4.0409312, lon: 9.6861820 }, // OSM node/6521096085 amenity=restaurant
        "Tourne dos madame GABANE": { lat: 4.0435917, lon: 9.6853937 }, // OSM node/5269281524 amenity=cafe
        "White House": { lat: 4.0238291, lon: 9.7009732 }, // OSM node/10697304605 amenity=restaurant
        // --- AJOUTS OVERPASS : SANTÉ ET ÉTABLISSEMENTS MÉDICAUX (200 lieux) ---
        "Ad Lucem Hospital Logbessou": { lat: 4.0831988, lon: 9.7837990 }, // OSM way/300482904 amenity=hospital
        "Africa Pharmacy": { lat: 4.0945104, lon: 9.6474628 }, // OSM node/4740242725 amenity=pharmacy
        "Alpha Clinical Health Centre Mambanda": { lat: 4.0720996, lon: 9.6669754 }, // OSM way/299452907 amenity=clinic
        "Cabinet Biomédical Adonaï": { lat: 4.0185928, lon: 9.7975505 }, // OSM node/8934346417 amenity=doctors
        "Cabinet de Soins Médicaux": { lat: 4.0374154, lon: 9.7186813 }, // OSM node/3255758369 amenity=doctors
        "Cabinet de Soins Médicaux l'Expérience": { lat: 4.0790550, lon: 9.7901585 }, // OSM way/300477822 amenity=doctors
        "Cabinet Dentaire": { lat: 4.0536537, lon: 9.7046385 }, // OSM node/3255758362 amenity=doctors
        "Cabinet medical chinois": { lat: 4.0719372, lon: 9.6635683 }, // OSM node/4444144982 amenity=doctors
        "Cabinet Médical Chinois Accupunture-Massage": { lat: 4.0730936, lon: 9.6778316 }, // OSM node/7713399388 amenity=doctors
        "Camaco CNC": { lat: 4.1131172, lon: 9.5946239 }, // OSM way/409831626 amenity=social_facility
        "Centre cabinet de soins Elim": { lat: 4.0494800, lon: 9.7746232 }, // OSM way/300428274 amenity=doctors
        "Centre de District de Bangais": { lat: 4.0947880, lon: 9.7650331 }, // OSM node/4389097656 amenity=clinic
        "Centre de Pneumo Physiologie": { lat: 4.0499636, lon: 9.7041016 }, // OSM way/299613477 amenity=clinic
        "Centre de Santé Aprosap Bonaberi": { lat: 4.0710239, lon: 9.6705809 }, // OSM way/299460118 amenity=clinic
        "Centre de Santé Catholique Deo Gratias Douala-Boko": { lat: 3.9904734, lon: 9.7736813 }, // OSM node/3255758384 amenity=clinic
        "Centre de Santé Cité SIC": { lat: 4.0514337, lon: 9.7310099 }, // OSM node/3255758385 amenity=clinic
        "Centre de Santé de Japoma": { lat: 4.0328224, lon: 9.8051988 }, // OSM way/300502333 amenity=clinic
        "Centre de Santé de Nylon Dibom II": { lat: 4.0140738, lon: 9.7476963 }, // OSM way/300148952 amenity=clinic
        "Centre de Sante de Yassa": { lat: 4.0018199, lon: 9.8047147 }, // OSM node/4447691233 amenity=clinic
        "Centre de Santé Espoir de Ndobo": { lat: 4.1014522, lon: 9.6348128 }, // OSM way/298310937 amenity=clinic
        "Centre de Santé et Maternité Sainte Thérèse": { lat: 4.0562057, lon: 9.7741382 }, // OSM node/3255758389 amenity=clinic
        "Centre de Sante Gromes garage": { lat: 4.0715583, lon: 9.6742121 }, // OSM way/299463789 amenity=clinic
        "Centre de Santé Intégré Bonago": { lat: 4.0384293, lon: 9.6835271 }, // OSM node/3255758386 amenity=clinic
        "Centre de sante integre (Chantier)": { lat: 4.1348003, lon: 9.5887166 }, // OSM way/368960675 amenity=clinic
        "Centre de Santé Intégré de Bekoko": { lat: 4.1149653, lon: 9.5794516 }, // OSM way/363342470 amenity=clinic
        "Centre de Santé La Passion": { lat: 3.9982019, lon: 9.7655926 }, // OSM way/300397727 amenity=clinic
        "Centre de Santé La Persévérance": { lat: 3.9791547, lon: 9.7678048 }, // OSM node/3255758387 amenity=clinic
        "Centre de Santé La Pitié": { lat: 4.0702262, lon: 9.6688988 }, // OSM node/3255758388 amenity=clinic
        "Centre de Sante le Compassion de Boko": { lat: 3.9948221, lon: 9.7632311 }, // OSM node/4446073961 amenity=clinic
        "Centre de Santé Le Flambeau": { lat: 4.0680812, lon: 9.7310588 }, // OSM way/299874353 amenity=clinic
        "Centre de Santé les Glycines": { lat: 4.0306206, lon: 9.7118002 }, // OSM node/3255758390 amenity=clinic
        "Centre de santé Libération de Bwadibo": { lat: 4.0928853, lon: 9.5818845 }, // OSM way/363331230 amenity=clinic
        "Centre de Santé Médicalisé de Bonendale": { lat: 4.1124669, lon: 9.6475433 }, // OSM way/301577213 amenity=clinic
        "Centre de Santé Polyvalent de Boko": { lat: 3.9929636, lon: 9.7628212 }, // OSM way/300367993 amenity=clinic
        "Centre de santé Saint Augustin": { lat: 4.1435789, lon: 9.5914676 }, // OSM way/363306767 amenity=clinic
        "Centre de Soins de Santé": { lat: 3.9977024, lon: 9.7494037 }, // OSM way/300205526 amenity=clinic
        "Centre Hospitalier": { lat: 4.0340637, lon: 9.7061742 }, // OSM way/299607814 amenity=hospital
        "Centre Médical Camrail": { lat: 4.0449824, lon: 9.7256409 }, // OSM way/299823086 amenity=clinic
        "Centre Medical d'Arrondissement": { lat: 4.0194970, lon: 9.7322633 }, // OSM way/299876471 amenity=clinic
        "Centre Médical d'Arrondissement de Bépanda": { lat: 4.0594408, lon: 9.7274013 }, // OSM node/3255758373 amenity=clinic
        "Centre Médical d'Arrondissement de Bonamoussadi": { lat: 4.0917815, lon: 9.7404983 }, // OSM way/319166310 amenity=clinic
        "Centre Médical d'Arrondissement de Congo": { lat: 4.0415012, lon: 9.7053440 }, // OSM way/299608920 amenity=clinic
        "Centre Médical de Bessengué": { lat: 4.0585558, lon: 9.7108211 }, // OSM node/4511233090 amenity=doctors
        "Centre Médical de la Gendarmerie de Mboppi": { lat: 4.0433570, lon: 9.7162214 }, // OSM node/3255758374 amenity=doctors
        "Centre médical des capucines": { lat: 4.0217880, lon: 9.7024855 }, // OSM node/5812896019 amenity=doctors
        "centre médical Dikolo": { lat: 4.0841599, lon: 9.6766052 }, // OSM node/4722286702 amenity=clinic
        "Centre Medical Islamique de L'union Koumba Bonaberi": { lat: 4.0710484, lon: 9.6697981 }, // OSM node/4444155063 amenity=doctors
        "Centre Médical La Référence": { lat: 4.0028622, lon: 9.7564140 }, // OSM way/300308133 amenity=clinic
        "Centre Médical la Solidarité": { lat: 4.0154581, lon: 9.7468309 }, // OSM node/3424944543 amenity=clinic
        "Centre Médical PK13": { lat: 4.0735437, lon: 9.7924557 }, // OSM way/300469370 amenity=clinic
        "centre medical pour les maldies du ventre": { lat: 4.0862355, lon: 9.7538575 }, // OSM node/6212293885 amenity=clinic
        "Centre Medical St Michel": { lat: 3.9972110, lon: 9.7649550 }, // OSM way/300387800 amenity=clinic
        "Centre Medico-Social Cité SIC": { lat: 4.0523354, lon: 9.7310914 }, // OSM node/3255758372 amenity=clinic
        "Centre Medico Social Horizon 2035": { lat: 3.9961530, lon: 9.7645388 }, // OSM way/300397341 amenity=clinic
        "Centre Médico Social La Paix": { lat: 4.0954484, lon: 9.7522371 }, // OSM way/300254860 amenity=clinic
        "Centre Neuro-Psychiatrique Sainte Jeanne": { lat: 4.0787121, lon: 9.7436545 }, // OSM way/781812750 amenity=hospital
        "CERAD": { lat: 4.0631475, lon: 9.7143187 }, // OSM node/4465138988 amenity=doctors
        "Chinecam": { lat: 4.0335625, lon: 9.7091708 }, // OSM node/3255758399 amenity=clinic
        "Clinic C2T": { lat: 4.0204292, lon: 9.7031042 }, // OSM node/9343810518 amenity=clinic
        "Clinique Arc-en-ciel": { lat: 4.0894192, lon: 9.7670392 }, // OSM node/3255758400 amenity=clinic
        "Clinique Chendjou Joseph": { lat: 4.0393096, lon: 9.6941169 }, // OSM way/456257317 amenity=clinic
        "Clinique Chrisma": { lat: 4.0138932, lon: 9.7332650 }, // OSM node/6547725185 amenity=clinic
        "Clinique de Chirurgie": { lat: 4.0675581, lon: 9.7105796 }, // OSM way/299694794 amenity=clinic
        "Clinique De Gaulle": { lat: 4.0251237, lon: 9.7051473 }, // OSM way/299607595 amenity=clinic
        "Clinique de l'Aéroport": { lat: 4.0200319, lon: 9.7051270 }, // OSM node/3255758405 amenity=clinic
        "Clinique de l'Université": { lat: 4.0548642, lon: 9.7330070 }, // OSM node/4418786090 amenity=clinic
        "Clinique de la source": { lat: 4.0706064, lon: 9.7184145 }, // OSM node/8148524320 amenity=clinic
        "Clinique de Tchoumba Julienne": { lat: 4.0964999, lon: 9.6693765 }, // OSM node/3255758404 amenity=clinic
        "Clinique des Cités": { lat: 4.0856681, lon: 9.7561984 }, // OSM way/450618875 amenity=clinic
        "Clinique des Rameaux": { lat: 4.0874058, lon: 9.6648434 }, // OSM node/3255758408 amenity=clinic
        "Clinique l'Oliveraie": { lat: 4.0589034, lon: 9.7038143 }, // OSM node/3255758409 amenity=clinic
        "Clinique la Bassée": { lat: 4.0970582, lon: 9.7413984 }, // OSM way/300095441 amenity=clinic
        "Clinique La Régénérescence": { lat: 4.0468130, lon: 9.7315818 }, // OSM way/299875191 amenity=clinic
        "Clinique Le Berceau": { lat: 4.0574540, lon: 9.7010624 }, // OSM way/299608800 amenity=clinic
        "Clinique Louis Pasteur": { lat: 4.0551566, lon: 9.7621568 }, // OSM node/3255758401 amenity=clinic
        "Clinique Médicale": { lat: 4.0254893, lon: 9.7038399 }, // OSM node/3255758402 amenity=clinic
        "Clinique Necker": { lat: 4.0921817, lon: 9.7448922 }, // OSM node/13943215801 amenity=clinic
        "Clinique Picardie": { lat: 4.0831098, lon: 9.7567474 }, // OSM way/300319100 amenity=clinic
        "Clinique Saint François": { lat: 4.0844137, lon: 9.7522241 }, // OSM way/300246788 amenity=clinic
        "Clinique Saint Nicolas": { lat: 4.0853330, lon: 9.7548565 }, // OSM way/300245219 amenity=clinic
        "Clinique Saint Thomas": { lat: 4.0736954, lon: 9.6733086 }, // OSM node/3255758403 amenity=clinic
        "CMA Sodiko": { lat: 4.0978515, lon: 9.6555256 }, // OSM way/298381262 amenity=clinic
        "Deido Pharmacy": { lat: 4.0608221, lon: 9.7130340 }, // OSM node/4402478172 amenity=pharmacy
        "Dispensaire et Maternité Sainte Rita": { lat: 4.0462152, lon: 9.7676444 }, // OSM way/410035724 amenity=doctors
        "Dispensaire Mission catholique": { lat: 4.1427739, lon: 9.5923960 }, // OSM way/363286101 amenity=clinic
        "Dispensaire Pouis Pasteur Annexe PK 9": { lat: 4.0471306, lon: 9.7653214 }, // OSM node/4413468293 amenity=clinic
        "Dispensaire St. Luc": { lat: 4.0068536, lon: 9.7558450 }, // OSM way/300247481 amenity=clinic
        "Djakoume Phamacy": { lat: 4.0585048, lon: 9.7278217 }, // OSM node/4418786102 amenity=pharmacy
        "Evergreen": { lat: 4.0972670, lon: 9.6434541 }, // OSM way/298313821 amenity=clinic
        "Fondation Médicale": { lat: 4.0518647, lon: 9.7000229 }, // OSM node/3255758414 amenity=clinic
        "Fondation Medicale Ad Lucem": { lat: 4.0893220, lon: 9.6680481 }, // OSM node/3255758413 amenity=clinic
        "Fondation Médicale Sarah Eboumbou": { lat: 4.0859800, lon: 9.7400938 }, // OSM node/4333925410 amenity=clinic
        "Fondation médicale Zaina": { lat: 4.0839388, lon: 9.6510684 }, // OSM node/4468113303 amenity=clinic
        "Fortune Clinic": { lat: 4.1099689, lon: 9.6215369 }, // OSM node/7816867185 amenity=hospital
        "Grande Cœur Pharmacie": { lat: 4.0669048, lon: 9.7588481 }, // OSM node/12019758169 amenity=pharmacy
        "Hallelujah Clinic": { lat: 4.0906519, lon: 9.6550109 }, // OSM node/5924509985 amenity=clinic
        "Hôpital Ad Lucem de Bali": { lat: 4.0361711, lon: 9.6994779 }, // OSM node/3255758415 amenity=hospital
        "Hôpital Catholique Notre Dame de l'Amour": { lat: 4.0786052, lon: 9.7677888 }, // OSM way/319166312 amenity=hospital
        "Hôpital de Bonamoussadi": { lat: 4.0833421, lon: 9.7252839 }, // OSM way/299831196 amenity=hospital
        "Hôpital de cardiologie": { lat: 4.1204546, lon: 9.5923715 }, // OSM way/368960274 amenity=hospital
        "Hôpital de District de Bonassama": { lat: 4.0718497, lon: 9.6858318 }, // OSM way/454385526 amenity=hospital
        "Hôpital de District de Deido": { lat: 4.0646092, lon: 9.7139113 }, // OSM way/299700922 amenity=hospital
        "Hôpital De District de la Cité des palmiers": { lat: 4.0519060, lon: 9.7619992 }, // OSM way/300373245 amenity=clinic
        "Hôpital de District de Logbaba": { lat: 4.0358140, lon: 9.7541755 }, // OSM way/319166315 amenity=hospital
        "Hôpital de District de New Bell": { lat: 4.0292826, lon: 9.7112203 }, // OSM way/299700904 amenity=hospital
        "Hôpital de District de Nylon": { lat: 4.0310389, lon: 9.7315948 }, // OSM way/319166316 amenity=hospital
        "Hôpital des soeurs": { lat: 4.0023275, lon: 9.7631335 }, // OSM way/300370962 amenity=clinic
        "Hôpital Général de Douala": { lat: 4.0647935, lon: 9.7584833 }, // OSM way/455175975 amenity=hospital
        "Hôpital Gynéco-Obstétrique et Pédiatrique de Douala": { lat: 3.9894601, lon: 9.7972578 }, // OSM way/375109987 amenity=hospital
        "Hôpital Militaire": { lat: 4.0338218, lon: 9.6851314 }, // OSM way/299547547 amenity=hospital
        "Hôpital Protestant Bonaberi CEBEC": { lat: 4.0939026, lon: 9.6530354 }, // OSM way/409973322 amenity=hospital
        "Hôpital Protestant Cité SIC": { lat: 4.0487119, lon: 9.7276385 }, // OSM node/3255758418 amenity=hospital
        "Hôpital Santa Héléna": { lat: 4.0574641, lon: 9.7821869 }, // OSM way/300428201 amenity=hospital
        "La Concorde": { lat: 4.0839733, lon: 9.7380540 }, // OSM node/12739450869 amenity=pharmacy
        "La Providence": { lat: 4.0872769, lon: 9.6650832 }, // OSM way/298435283 amenity=pharmacy
        "Laborex": { lat: 4.0521309, lon: 9.7012446 }, // OSM way/299607302 amenity=pharmacy
        "Léproserie de La Dibamba": { lat: 3.9673748, lon: 9.8165942 }, // OSM way/319166318 amenity=hospital
        "louxia pharmacie": { lat: 4.0310398, lon: 9.7895344 }, // OSM node/4447581363 amenity=pharmacy
        "Maternité Saint Paul de Nylon": { lat: 4.0380289, lon: 9.7254494 }, // OSM way/319166319 amenity=hospital
        "Mboalal": { lat: 4.0492361, lon: 9.7160507 }, // OSM node/11591869366 amenity=social_facility
        "Mboppi Baptist Hospital": { lat: 4.0409142, lon: 9.7163606 }, // OSM way/456644468 amenity=clinic
        "Nkomba Mambanda Phamarcy": { lat: 4.0711820, lon: 9.6679655 }, // OSM way/299453623 amenity=pharmacy
        "Nouveau pharmacie d'Akwa": { lat: 4.0463672, lon: 9.6983813 }, // OSM node/7832097786 amenity=pharmacy
        "Novel Medical Center": { lat: 4.0911064, lon: 9.6650381 }, // OSM way/319166320 amenity=doctors
        "Orphelinat Main dans la Main": { lat: 4.0893505, lon: 9.7394560 }, // OSM node/12753160107 amenity=social_facility
        "PAD Centre Medico-Social": { lat: 4.0661198, lon: 9.7038505 }, // OSM way/299608993 amenity=hospital
        "People's pharmacy PK 8": { lat: 4.0472540, lon: 9.7594862 }, // OSM node/4413468087 amenity=pharmacy
        "Phamacie de l'Amour": { lat: 4.0957729, lon: 9.6510038 }, // OSM node/4523809419 amenity=pharmacy
        "Phamacie de l'Horizon": { lat: 4.0660691, lon: 9.7293575 }, // OSM way/442604623 amenity=pharmacy
        "Pharmacie Akwa-Nord": { lat: 4.0733526, lon: 9.7168246 }, // OSM way/456090655 amenity=pharmacy
        "Pharmacie Axiale": { lat: 4.0707651, lon: 9.7187070 }, // OSM way/299769716 amenity=pharmacy
        "Pharmacie Bell": { lat: 4.0358998, lon: 9.6941275 }, // OSM node/967892138 amenity=pharmacy
        "PHARMACIE CARREFOUR PK11": { lat: 4.0510887, lon: 9.7767535 }, // OSM way/410034588 amenity=pharmacy
        "Pharmacie Carrefour Z": { lat: 4.0545973, lon: 9.7495663 }, // OSM node/6681130985 amenity=pharmacy
        "Pharmacie de Bonambappe": { lat: 4.0738794, lon: 9.6760028 }, // OSM node/7713430785 amenity=pharmacy
        "Pharmacie de Bonapriso": { lat: 4.0245088, lon: 9.6987122 }, // OSM node/8118627917 amenity=pharmacy
        "Pharmacie de Côte": { lat: 4.0404472, lon: 9.6934536 }, // OSM node/4525298987 amenity=pharmacy
        "Pharmacie de Douala": { lat: 4.0458593, lon: 9.6992217 }, // OSM node/6633200985 amenity=pharmacy
        "Pharmacie de Grace": { lat: 4.0725379, lon: 9.6685079 }, // OSM node/4442370288 amenity=pharmacy
        "Pharmacie de l'Harmonie": { lat: 4.0828583, lon: 9.7200695 }, // OSM way/457299351 amenity=pharmacy
        "Pharmacie De La Charité": { lat: 4.0423039, lon: 9.7154682 }, // OSM node/13760089522 amenity=pharmacy
        "Pharmacie de la Jouvence": { lat: 4.0507694, lon: 9.6982090 }, // OSM node/4543647557 amenity=pharmacy
        "Pharmacie de La République PK14": { lat: 4.0782897, lon: 9.7934699 }, // OSM way/300477787 amenity=pharmacy
        "Pharmacie de la Rive": { lat: 4.0678133, lon: 9.7126033 }, // OSM node/4340980389 amenity=pharmacy
        "Pharmacie de la trinite": { lat: 4.0543108, lon: 9.7005790 }, // OSM node/6641237786 amenity=pharmacy
        "Pharmacie de Logbaba": { lat: 4.0322434, lon: 9.7667239 }, // OSM node/13059458386 amenity=pharmacy
        "Pharmacie de Logpom": { lat: 4.0827900, lon: 9.7705000 }, // OSM node/13206776830 amenity=pharmacy
        "Pharmacie de Ndobo": { lat: 4.0943965, lon: 9.6430018 }, // OSM way/409970886 amenity=pharmacy
        "Pharmacie de Palmier": { lat: 4.0447129, lon: 9.6866806 }, // OSM node/4402748924 amenity=pharmacy
        "Pharmacie de Rocher": { lat: 4.0486982, lon: 9.7408878 }, // OSM way/300103488 amenity=pharmacy
        "Pharmacie de salen": { lat: 4.0984116, lon: 9.7369068 }, // OSM way/300008634 amenity=pharmacy
        "Pharmacie de Yassa": { lat: 3.9996216, lon: 9.8027194 }, // OSM node/12737638244 amenity=pharmacy
        "Pharmacie des Hopitaux": { lat: 4.0486785, lon: 9.7011281 }, // OSM way/457419049 amenity=pharmacy
        "Pharmacie du Boulevard": { lat: 4.0229747, lon: 9.7938086 }, // OSM node/4447581354 amenity=pharmacy
        "Pharmacie du Pont": { lat: 4.0708559, lon: 9.6828074 }, // OSM node/7713315091 amenity=pharmacy
        "Pharmacie Gabriel": { lat: 4.0594944, lon: 9.7244152 }, // OSM way/299821220 amenity=pharmacy
        "Pharmacie Joss": { lat: 4.0421376, lon: 9.6870513 }, // OSM node/1217636098 amenity=pharmacy
        "Pharmacie KD": { lat: 4.0668533, lon: 9.7091293 }, // OSM node/4393873409 amenity=pharmacy
        "Pharmacie Kotto": { lat: 4.0917918, lon: 9.7496647 }, // OSM way/300204108 amenity=pharmacy
        "Pharmacie La Concorde": { lat: 4.0550517, lon: 9.6989115 }, // OSM way/455843766 amenity=pharmacy
        "Pharmacie La Coupole": { lat: 4.0636394, lon: 9.7144100 }, // OSM node/4402478176 amenity=pharmacy
        "Pharmacie la patience": { lat: 4.0811236, lon: 9.7471699 }, // OSM node/4382447689 amenity=pharmacy
        "Pharmacie La Shekinah": { lat: 4.0022331, lon: 9.7619248 }, // OSM way/300367521 amenity=pharmacy
        "Pharmacie la Vita": { lat: 4.0361231, lon: 9.7627081 }, // OSM node/4414657921 amenity=pharmacy
        "Pharmacie Lamarine": { lat: 4.0634896, lon: 9.7060059 }, // OSM node/4355986394 amenity=pharmacy
        "Pharmacie Les Merveilles": { lat: 4.0414660, lon: 9.7453275 }, // OSM node/4414699603 amenity=pharmacy
        "Pharmacie Lilias": { lat: 4.0698331, lon: 9.7261406 }, // OSM node/4402711544 amenity=pharmacy
        "Pharmacie Makepe": { lat: 4.0848383, lon: 9.7552636 }, // OSM node/4475378856 amenity=pharmacy
        "Pharmacie Mondial": { lat: 4.0579721, lon: 9.7103307 }, // OSM way/457396216 amenity=pharmacy
        "Pharmacie notre dame des victoire": { lat: 4.0869821, lon: 9.7650562 }, // OSM node/4386655701 amenity=pharmacy
        "Pharmacie Nouvelle": { lat: 4.0483093, lon: 9.6944746 }, // OSM node/4523355882 amenity=pharmacy
        "Pharmacie Olympique": { lat: 4.0599154, lon: 9.7022587 }, // OSM way/410257559 amenity=pharmacy
        "Pharmacie PK8": { lat: 4.0462689, lon: 9.7536397 }, // OSM node/4464016533 amenity=pharmacy
        "Pharmacie Royale": { lat: 4.0272689, lon: 9.7039800 }, // OSM node/12750491972 amenity=pharmacy
        "Pharmacie Shell": { lat: 4.0087858, lon: 9.7421991 }, // OSM node/13311229538 amenity=pharmacy
        "Pharmacie Sipen": { lat: 4.0326219, lon: 9.7253427 }, // OSM node/13311222570 amenity=pharmacy
        "Pharmacie St Pierre": { lat: 4.0145345, lon: 9.7286746 }, // OSM node/13424594989 amenity=pharmacy
        "Pharmacy Cosmos Sante": { lat: 4.0461071, lon: 9.7322225 }, // OSM way/299887223 amenity=pharmacy
        "Pharmacy de Ndog-passi axe-lourd": { lat: 4.0048605, lon: 9.7549902 }, // OSM node/4413468071 amenity=pharmacy
        "Pharmacy ESSEC": { lat: 4.0532982, lon: 9.7359075 }, // OSM node/4418786088 amenity=pharmacy
        "Pharmacy Gabriel": { lat: 4.0597963, lon: 9.7248179 }, // OSM node/4419001712 amenity=pharmacy
        "Pharmacy la Vita Nyalla": { lat: 4.0337102, lon: 9.7835023 }, // OSM node/4415137600 amenity=pharmacy
        "Pharmacy Sante pour tous": { lat: 4.0520481, lon: 9.7194109 }, // OSM node/4419001723 amenity=pharmacy
        "Pharmarcie de la cité des palmiers": { lat: 4.0528334, lon: 9.7616632 }, // OSM node/5807235206 amenity=pharmacy
        "Plateforme de Diagnostic Médical de Douala": { lat: 4.0825605, lon: 9.7266139 }, // OSM node/5178318476 amenity=clinic
        "Polyclinique": { lat: 4.0899185, lon: 9.6601090 }, // OSM way/455148248 amenity=clinic
        "Polyclinique Bonanjo": { lat: 4.0390662, lon: 9.6875692 }, // OSM node/3255758427 amenity=clinic
        "polyclinique Chrisma": { lat: 3.9987403, lon: 9.7655980 }, // OSM node/9708931917 amenity=clinic
        "Polyclinique Daah Njiabi": { lat: 4.0565042, lon: 9.7086292 }, // OSM way/299704251 amenity=clinic
        "Polyclinique de Poitiers": { lat: 4.0464647, lon: 9.6992475 }, // OSM node/4524631890 amenity=clinic
        "Polyclinique Idimed": { lat: 4.0278133, lon: 9.7037793 }, // OSM node/3255758428 amenity=clinic
        "Polyclinique Soppo Priso": { lat: 4.0291522, lon: 9.6953591 }, // OSM node/3255758429 amenity=clinic
        "Presbyterian Health Center": { lat: 4.0700114, lon: 9.7216093 }, // OSM node/3255758430 amenity=clinic
        "Saint Ange": { lat: 4.0243575, lon: 9.6981701 }, // OSM node/6004672985 amenity=doctors
        "Saint Padre Pio Hospital": { lat: 4.0757699, lon: 9.7176932 }, // OSM way/456089133 amenity=hospital
        "Team @ Solutions (T@S)": { lat: 4.0606771, lon: 9.7191735 }, // OSM node/6990209329 amenity=social_facility
        "UBI PHARM": { lat: 4.0343732, lon: 9.7359066 }, // OSM way/410217040 amenity=pharmacy
        "UNHCR": { lat: 4.0215984, lon: 9.7068179 }, // OSM node/5574513438 amenity=social_facility
        "Wisdom Health Care Center": { lat: 4.0965418, lon: 9.6563262 }, // OSM way/298377550 amenity=clinic
        "Wisdom healthcare center": { lat: 4.0934291, lon: 9.6220286 }, // OSM way/364139738 amenity=doctors
        // --- AJOUTS OVERPASS : SÉCURITÉ ET JUSTICE (25 lieux) ---
        "Comissariat du 4éme": { lat: 4.0605041, lon: 9.7037739 }, // OSM way/299606534 amenity=police
        "Commecarait Mambanda": { lat: 4.0688199, lon: 9.6578963 }, // OSM way/298435609 amenity=police
        "Commissarait centre Numero 2 de la ville de Douala": { lat: 4.0589973, lon: 9.7271956 }, // OSM node/4419001707 amenity=police
        "Commissariat 13ème": { lat: 4.0712012, lon: 9.7920337 }, // OSM way/300469242 amenity=police
        "Commissariat Central 4": { lat: 4.0829521, lon: 9.7775362 }, // OSM node/4389097684 amenity=police
        "Commissariat Central Douala IV": { lat: 4.0706506, lon: 9.6860973 }, // OSM way/299538497 amenity=police
        "Commissariat de Sécurité Publique": { lat: 4.0967661, lon: 9.6484449 }, // OSM node/4443408452 amenity=police
        "Commissariat du 12e": { lat: 4.0994252, lon: 9.7412940 }, // OSM way/300095483 amenity=police
        "Commissariat du 15e Arrondissement": { lat: 4.1038378, lon: 9.6176840 }, // OSM node/4523743601 amenity=police
        "Commissariat du 8eme": { lat: 4.0281153, lon: 9.7355045 }, // OSM way/299940362 amenity=police
        "Commissariat du 9éme": { lat: 4.0654406, lon: 9.7144122 }, // OSM way/299701895 amenity=police
        "Gendamerie": { lat: 4.0671142, lon: 9.7029592 }, // OSM node/4476966001 amenity=police
        "Gendamerie de Yassa": { lat: 4.0013779, lon: 9.8054846 }, // OSM way/300498821 amenity=police
        "Gendarmerie": { lat: 4.0703982, lon: 9.6869396 }, // OSM way/299550827 amenity=police
        "Gendarmerie de Bépanda": { lat: 4.0703730, lon: 9.7241353 }, // OSM node/8148524220 amenity=police
        "Gendarmerie de bonaberie": { lat: 4.0752413, lon: 9.6748077 }, // OSM way/299451898 amenity=police
        "Gendarmerie Nationale Bojongo": { lat: 4.0981077, lon: 9.6243308 }, // OSM way/448338086 amenity=police
        "Gendarmerie Nationale Bonendale": { lat: 4.1111966, lon: 9.6433675 }, // OSM way/298317348 amenity=police
        "Gendarmerie nationale- Compagnie de bonaberie": { lat: 4.0754138, lon: 9.6742311 }, // OSM node/7713477687 amenity=police
        "Groupement Mobile d’Intervention N°2": { lat: 4.0406646, lon: 9.6847372 }, // OSM node/4537782550 amenity=police
        "Peloton routier motorisé": { lat: 4.0705778, lon: 9.6866653 }, // OSM way/299547697 amenity=police
        "Tribunal de Première Instance": { lat: 4.0392577, lon: 9.6829511 }, // OSM way/299537757 amenity=courthouse
        "Tribunal de Première Instance Douala-Bonabéri": { lat: 4.0705560, lon: 9.6834582 }, // OSM node/2608217368 amenity=courthouse
        "Tribunal de Première Instance Ndokoti": { lat: 4.0458862, lon: 9.7441978 }, // OSM node/4510856630 amenity=courthouse
        "Tribunal Militaire": { lat: 4.0343100, lon: 9.6869899 }, // OSM way/299540491 amenity=courthouse
        // --- AJOUTS OVERPASS : SERVICES ET ÉQUIPEMENTS (6 lieux) ---
        "CanalOlympia Bessengué": { lat: 4.0554294, lon: 9.7121274 }, // OSM way/881966906 amenity=cinema
        "Foyer Touristique et Culturel de Bwadibo": { lat: 4.0991317, lon: 9.5774269 }, // OSM way/363295092 amenity=arts_centre
        "Genesis Cinema": { lat: 4.0223748, lon: 9.7197697 }, // OSM node/13067945466 amenity=cinema
        "L'Eden": { lat: 4.0546380, lon: 9.7150348 }, // OSM way/299702166 amenity=cinema
        "Omnisport Cine Plaza": { lat: 4.0586161, lon: 9.7231140 }, // OSM way/299774304 amenity=cinema
        "Palais de la Culture Sawa": { lat: 4.0447500, lon: 9.6909943 }, // OSM way/1244876522 amenity=arts_centre
        // --- AJOUTS OVERPASS : SPORTS ET LOISIRS (17 lieux) ---
        "chez papa martin": { lat: 4.0639540, lon: 9.7233090 }, // OSM node/9845637459 leisure=park
        "Complexe sportif de Japoma": { lat: 4.0053347, lon: 9.8248531 }, // OSM way/533192150 leisure=sports_centre
        "Gymnase": { lat: 4.0344093, lon: 9.6906482 }, // OSM way/457736132 leisure=sports_centre
        "Kadji Sports Academy": { lat: 4.1361751, lon: 9.5528994 }, // OSM way/369297612 leisure=sports_centre
        "Parc d’Akwa": { lat: 4.0437553, lon: 9.7037895 }, // OSM way/1147764835 leisure=park
        "Parc de Bonaloka": { lat: 4.0278876, lon: 9.7247830 }, // OSM way/1147673420 leisure=park
        "Parc des Princes Bell": { lat: 4.0366904, lon: 9.6912769 }, // OSM way/59069550 leisure=park
        "Parc du Kondi": { lat: 4.0472039, lon: 9.7611324 }, // OSM way/1147675703 leisure=park
        "Parc du Mbanya": { lat: 4.0807057, lon: 9.7258360 }, // OSM way/1147658330 leisure=park
        "Parc du Tongo’a Bassa": { lat: 4.0621089, lon: 9.7313318 }, // OSM way/1147670139 leisure=park
        "Parc Source Mbappé": { lat: 4.0531617, lon: 9.7277189 }, // OSM way/1147685463 leisure=park
        "Place du Gouvernement": { lat: 4.0429513, lon: 9.6864535 }, // OSM way/105740057 leisure=park
        "stade Cicam": { lat: 4.0530136, lon: 9.7378023 }, // OSM way/444125822 leisure=stadium
        "Stade de Bonamoussadi": { lat: 4.0945871, lon: 9.7396052 }, // OSM way/900485476 leisure=sports_centre
        "Stade de Japoma": { lat: 4.0053109, lon: 9.8251418 }, // OSM way/533192151 leisure=stadium
        "Stade de la Réunification": { lat: 4.0554308, lon: 9.7189118 }, // OSM way/301198913 leisure=sports_centre
        "Stade Mbappé Léppé": { lat: 4.0443215, lon: 9.6938795 }, // OSM way/300713721 leisure=stadium
        // --- AJOUTS OVERPASS : TRANSPORT ET INFRASTRUCTURES (135 lieux) ---
        "1.832": { lat: 4.0795986, lon: 9.7228406 }, // OSM way/454553637 bridge=yes
        "4ème Rue": { lat: 4.0693945, lon: 9.6851557 }, // OSM way/605873333 bridge=yes
        "Aéroport international de Douala": { lat: 4.0129554, lon: 9.7216091 }, // OSM way/274896463 aeroway=aerodrome
        "African Union Base": { lat: 4.0219772, lon: 9.7139613 }, // OSM way/1188136799 landuse=military
        "Afrigaz": { lat: 4.0860991, lon: 9.6660779 }, // OSM node/4449200634 amenity=fuel
        "Alpha oil": { lat: 4.0607990, lon: 9.7847000 }, // OSM node/4413360078 amenity=fuel
        "Autoroute de l'Aviation": { lat: 4.0200490, lon: 9.7184318 }, // OSM way/97685782 bridge=yes
        "Avenue du Docteur Jamot (N° 1.407)": { lat: 4.0391600, lon: 9.7062589 }, // OSM way/998979343 bridge=yes
        "Avenue du Géneral de Gaulle(N°1.051)": { lat: 4.0133988, lon: 9.7073928 }, // OSM way/59067775 bridge=yes
        "Avenue Japoma": { lat: 4.0476395, lon: 9.7609588 }, // OSM way/457491880 bridge=yes
        "Axe Centrale Douala-Edea": { lat: 4.0118752, lon: 9.7323822 }, // OSM way/460393275 bridge=yes
        "Blessing": { lat: 3.9968505, lon: 9.8275824 }, // OSM node/4163605093 amenity=fuel
        "Bocom Direction Générale": { lat: 4.0493380, lon: 9.7012923 }, // OSM way/410237698 amenity=fuel
        "Bocom Mambanda": { lat: 4.0710980, lon: 9.6669647 }, // OSM way/299465027 amenity=fuel
        "bocom Missoké": { lat: 4.0648740, lon: 9.7424371 }, // OSM node/5079686621 amenity=fuel
        "Boulevard de l'Unité": { lat: 4.0469573, lon: 9.7175959 }, // OSM way/229923495 bridge=yes
        "Boulevard de la Liberté": { lat: 4.0613742, lon: 9.7040277 }, // OSM way/229919716 bridge=yes
        "Camrad Voyage": { lat: 4.0717377, lon: 9.7291350 }, // OSM way/299884957 amenity=bus_station
        "Carrefour BP Cité": { lat: 4.0473693, lon: 9.7284280 }, // OSM node/732152205 junction=yes
        "Carrefour Chicago": { lat: 4.0031962, lon: 9.7705780 }, // OSM node/732148859 junction=yes
        "Carrefour Deido Plage": { lat: 4.0688502, lon: 9.7119326 }, // OSM node/732118162 junction=yes
        "Carrefour Espoir": { lat: 4.0230257, lon: 9.7469408 }, // OSM node/7036458747 junction=yes
        "Carrefour Nyalla Rail": { lat: 4.0346692, lon: 9.7786977 }, // OSM node/732132267 junction=yes
        "Carrefour Sodiko": { lat: 4.0900536, lon: 9.6609726 }, // OSM way/587509969 junction=roundabout
        "Citizen's Oil": { lat: 4.0831716, lon: 9.7832263 }, // OSM way/300468079 amenity=fuel
        "Complex-Oil": { lat: 4.0951322, lon: 9.6412715 }, // OSM way/409963452 amenity=fuel
        "Delta Petroleum": { lat: 4.0331378, lon: 9.8235836 }, // OSM way/409817341 amenity=fuel
        "Destiny Voyage": { lat: 4.0710365, lon: 9.7295584 }, // OSM way/299875376 amenity=bus_station
        "Dibamba": { lat: 4.0472978, lon: 9.8314189 }, // OSM node/3778809015 railway=halt
        "Douala-Bafoussam": { lat: 4.1189649, lon: 9.5864992 }, // OSM way/59068532 bridge=yes
        "Douala Bessengué": { lat: 4.0535804, lon: 9.7111434 }, // OSM node/3779375469 railway=station
        "Échangeur de Békoko": { lat: 4.1183931, lon: 9.5868660 }, // OSM node/1111607992 junction=yes
        "Edea Park": { lat: 4.0361604, lon: 9.7253966 }, // OSM node/8354115018 amenity=bus_station
        "Fin goudron Mbangue": { lat: 4.1003722, lon: 9.7506716 }, // OSM node/4198316091 public_transport=platform
        "FineXs Voyage": { lat: 4.0437256, lon: 9.7023884 }, // OSM node/4369209992 amenity=bus_station
        "fonctaine": { lat: 4.0980184, lon: 9.7721598 }, // OSM way/441137897 junction=yes
        "Garanti Express": { lat: 4.0434225, lon: 9.7061738 }, // OSM node/4563751090 amenity=bus_station
        "Gare Routière de Bonaberi": { lat: 4.0975410, lon: 9.6537178 }, // OSM way/449371637 amenity=bus_station
        "Gare Routière de Mboppi": { lat: 4.0418005, lon: 9.7167699 }, // OSM way/456644454 amenity=bus_station
        "Gare routière de Yapaki": { lat: 4.1160608, lon: 9.5895960 }, // OSM way/369337762 amenity=bus_station
        "Gare Routière Touristique": { lat: 4.0437158, lon: 9.7011895 }, // OSM way/339170958 amenity=bus_station
        "Green Oil": { lat: 4.0049324, lon: 9.8577789 }, // OSM way/652103478 amenity=fuel
        "Hydrac S.A.": { lat: 4.0293245, lon: 9.7225329 }, // OSM way/410218696 amenity=fuel
        "MRS Cité des Palmiers": { lat: 4.0520822, lon: 9.7615501 }, // OSM way/300364785 amenity=fuel
        "MRS Manga Bell": { lat: 4.0363260, lon: 9.6957457 }, // OSM way/410223405 amenity=fuel
        "MRS Ndokoti": { lat: 4.0445078, lon: 9.7482123 }, // OSM way/301594369 amenity=fuel
        "MRS Nkololoun": { lat: 4.0367564, lon: 9.7138892 }, // OSM way/301594370 amenity=fuel
        "MRS Village": { lat: 4.0088320, lon: 9.7412931 }, // OSM node/4413468051 amenity=fuel
        "Neptune Oil": { lat: 4.0962662, lon: 9.6535277 }, // OSM way/409975080 amenity=fuel
        "nouvelle route": { lat: 4.0698078, lon: 9.6852358 }, // OSM way/59070777 junction=roundabout
        "Oilibya Bonamoussadi": { lat: 4.0851023, lon: 9.7333340 }, // OSM node/2993783984 amenity=fuel
        "Oilibya Bonapriso": { lat: 4.0321676, lon: 9.6953425 }, // OSM way/410004193 amenity=fuel
        "Oilibya Ndokoti": { lat: 4.0491801, lon: 9.7402691 }, // OSM way/300109525 amenity=fuel
        "Passerelle": { lat: 4.0393769, lon: 9.7468929 }, // OSM way/350599755 bridge=yes
        "Petroleum": { lat: 4.0094000, lon: 9.8729480 }, // OSM node/12737636950 amenity=fuel
        "Petrolex Bojongo": { lat: 4.1024883, lon: 9.6289909 }, // OSM way/409954398 amenity=fuel
        "Place de Dakar": { lat: 4.0605919, lon: 9.7032512 }, // OSM way/59262516 junction=roundabout
        "Place de l'Indépendance": { lat: 4.0366875, lon: 9.7059381 }, // OSM way/454491426 junction=roundabout
        "Place des Lions Indomptables": { lat: 4.0504830, lon: 9.7023177 }, // OSM way/59262512 junction=roundabout
        "Pont Ferroviaire du Wouri": { lat: 4.0715182, lon: 9.6931669 }, // OSM way/553080656 railway=rail
        "Pont Routier du Wouri vers Deido": { lat: 4.0716088, lon: 9.6931490 }, // OSM way/553571781 bridge=yes
        "Pont sur le Wouri vers Bonaberi": { lat: 4.0717401, lon: 9.6931287 }, // OSM way/59272320 bridge=yes
        "PPSM": { lat: 4.0298696, lon: 9.7229140 }, // OSM way/410218697 amenity=fuel
        "Premier Pont du Wouri": { lat: 4.0719102, lon: 9.6931046 }, // OSM way/605873338 bridge=yes
        "Presidential Pavillion": { lat: 4.0119544, lon: 9.7188080 }, // OSM way/1188126405 aeroway=terminal
        "Quai de la Marine(N°1.031)": { lat: 4.0477680, lon: 9.6890491 }, // OSM way/456668684 bridge=yes
        "Rond point": { lat: 4.0664738, lon: 9.7091928 }, // OSM node/732145911 
        "Rond-Point Maetur": { lat: 4.0855427, lon: 9.7341384 }, // OSM way/228388133 junction=roundabout
        "Route Camp Yabassi": { lat: 4.0399595, lon: 9.7113068 }, // OSM way/856834869 bridge=yes
        "Route de Japoma": { lat: 4.0352064, lon: 9.8132383 }, // OSM way/855832344 junction=roundabout
        "Route Logbaba-cité des Palmiers": { lat: 4.0459453, lon: 9.7603157 }, // OSM way/611242323 bridge=yes
        "Rue 1.790": { lat: 4.0634750, lon: 9.7124955 }, // OSM way/615275600 bridge=yes
        "Rue 4.014": { lat: 4.0900226, lon: 9.6609758 }, // OSM way/587509967 bridge=yes
        "Rue 4.135": { lat: 4.0754322, lon: 9.6585327 }, // OSM way/611153651 bridge=yes
        "Rue 4.201": { lat: 4.0745192, lon: 9.6569624 }, // OSM way/611153649 bridge=yes
        "Rue 4.546": { lat: 4.1028779, lon: 9.6483474 }, // OSM way/1485160358 bridge=yes
        "Rue 4.649": { lat: 4.0795681, lon: 9.6426615 }, // OSM way/1161640146 bridge=yes
        "Rue 4.656": { lat: 4.0828806, lon: 9.6450456 }, // OSM way/610271932 bridge=yes
        "Rue 4.676": { lat: 4.0836484, lon: 9.6484778 }, // OSM way/610530931 bridge=yes
        "Rue de Deido Bassa(N°1.878)": { lat: 4.0578677, lon: 9.7285245 }, // OSM way/229554709 bridge=yes
        "Ruellle": { lat: 4.0601544, lon: 9.7188462 }, // OSM way/1241128109 bridge=yes
        "Socamit": { lat: 4.0295123, lon: 9.7903108 }, // OSM node/4447581361 amenity=fuel
        "SOCAMIT OIL": { lat: 4.1166574, lon: 9.5901054 }, // OSM way/369093877 amenity=fuel
        "STATION BLESSING YAPAKI": { lat: 4.1279586, lon: 9.5889155 }, // OSM way/369119639 amenity=fuel
        "Station Neptune": { lat: 4.0969057, lon: 9.7534095 }, // OSM node/4198317990 amenity=fuel
        "Station service Blessing": { lat: 4.1290262, lon: 9.5800871 }, // OSM way/369125452 amenity=fuel
        "Station service CITIZEN": { lat: 4.1332651, lon: 9.5772648 }, // OSM way/369125454 amenity=fuel
        "Station servixe First oil": { lat: 4.0717991, lon: 9.7181834 }, // OSM node/8148288221 amenity=fuel
        "TOTAL Aéroport Dla": { lat: 4.0155083, lon: 9.7267159 }, // OSM node/9151331817 amenity=fuel
        "Total Akwa": { lat: 4.0555383, lon: 9.6992138 }, // OSM way/410261528 amenity=fuel
        "TOTAL Beedi": { lat: 4.0611157, lon: 9.7653680 }, // OSM node/9152250617 amenity=fuel
        "TOTAL Bepanda Yoyong": { lat: 4.0659100, lon: 9.7317752 }, // OSM node/9152203217 amenity=fuel
        "TOTAL Besseke": { lat: 4.0477520, lon: 9.6899852 }, // OSM node/4356068292 amenity=fuel
        "TOTAL Bessengué": { lat: 4.0568302, lon: 9.7088375 }, // OSM node/3056587789 amenity=fuel
        "TOTAL Bojongo": { lat: 4.0994153, lon: 9.6363047 }, // OSM node/9152372518 amenity=fuel
        "TOTAL Bonalembé": { lat: 4.0434796, lon: 9.7107351 }, // OSM node/3056587784 amenity=fuel
        "TOTAL Bonamoudourou": { lat: 4.0595749, lon: 9.7114202 }, // OSM node/9152190717 amenity=fuel
        "TOTAL Bonamoussadi 1": { lat: 4.0864022, lon: 9.7345574 }, // OSM node/2993795424 amenity=fuel
        "TOTAL Bonamoussadi 2": { lat: 4.0842621, lon: 9.7325975 }, // OSM node/4394643454 amenity=fuel
        "TOTAL Bonateki 2": { lat: 4.0705969, lon: 9.7141088 }, // OSM node/4393873414 amenity=fuel
        "TOTAL Carrefour Z": { lat: 4.0547778, lon: 9.7493386 }, // OSM node/3056587787 amenity=fuel
        "TOTAL Cité des Palmiers": { lat: 4.0480436, lon: 9.7615970 }, // OSM node/4413468289 amenity=fuel
        "TOTAL Cité SIC": { lat: 4.0475914, lon: 9.7282210 }, // OSM node/9152236818 amenity=fuel
        "Total Energies": { lat: 4.0035305, lon: 9.8531582 }, // OSM node/4163644189 amenity=fuel
        "TOTAL Gare Bassa": { lat: 4.0421846, lon: 9.7445008 }, // OSM node/9152236717 amenity=fuel
        "TOTAL Grand MALL": { lat: 4.0249662, lon: 9.7203478 }, // OSM node/9151890917 amenity=fuel
        "Total Indépendance": { lat: 4.0277051, lon: 9.7064829 }, // OSM way/299611429 amenity=fuel
        "TOTAL Independence": { lat: 4.0276968, lon: 9.7064831 }, // OSM node/9151967617 amenity=fuel
        "TOTAL Jomat": { lat: 4.0427373, lon: 9.7065176 }, // OSM node/3056587783 amenity=fuel
        "TOTAL Kassalafam": { lat: 4.0364567, lon: 9.7114226 }, // OSM node/9152109117 amenity=fuel
        "Total Koch": { lat: 4.0535750, lon: 9.7044520 }, // OSM way/301594386 amenity=fuel
        "TOTAL Laquintinie": { lat: 4.0494728, lon: 9.7042089 }, // OSM node/3056587786 amenity=fuel
        "TOTAL Logbaba": { lat: 4.0372883, lon: 9.7608426 }, // OSM node/4414657919 amenity=fuel
        "TOTAL Logpom": { lat: 4.0833768, lon: 9.7703447 }, // OSM node/9152250618 amenity=fuel
        "TOTAL MAGZI Dla": { lat: 4.0389107, lon: 9.7415026 }, // OSM node/9152236817 amenity=fuel
        "TOTAL Maképé": { lat: 4.0770060, lon: 9.7510823 }, // OSM node/4382170114 amenity=fuel
        "TOTAL Manga Bell": { lat: 4.0366100, lon: 9.7013101 }, // OSM node/3056587781 amenity=fuel
        "TOTAL Mbanga Bakoko": { lat: 4.0175835, lon: 9.7962153 }, // OSM node/9151331617 amenity=fuel
        "TOTAL Ndogpassi": { lat: 4.0101406, lon: 9.7489035 }, // OSM node/9151331717 amenity=fuel
        "Total Ndokoti": { lat: 4.0412483, lon: 9.7455508 }, // OSM node/4414699604 amenity=fuel
        "TOTAL Neuilly 2": { lat: 4.0279807, lon: 9.6886937 }, // OSM node/9152033717 amenity=fuel
        "TOTAL Ngodi": { lat: 4.0430855, lon: 9.7099050 }, // OSM node/9152077517 amenity=fuel
        "TOTAL Njo Njo": { lat: 4.0359295, lon: 9.6947405 }, // OSM node/9152033817 amenity=fuel
        "Total Njoh Njoh": { lat: 4.0359349, lon: 9.6947418 }, // OSM way/301594392 amenity=fuel
        "Total Palmiers": { lat: 4.0480597, lon: 9.7616696 }, // OSM way/301594383 amenity=fuel
        "TOTAL PK 12": { lat: 4.0646222, lon: 9.7875065 }, // OSM node/9152250717 amenity=fuel
        "Total PK12": { lat: 4.0646273, lon: 9.7875077 }, // OSM way/410018980 amenity=fuel
        "TOTAL Président": { lat: 4.0456781, lon: 9.6987054 }, // OSM node/9152077518 amenity=fuel
        "TOTAL Réunification": { lat: 4.0543558, lon: 9.7150694 }, // OSM node/9152157617 amenity=fuel
        "TOTAL Wouri 1": { lat: 4.0637430, lon: 9.7068610 }, // OSM node/9152162218 amenity=fuel
        "TOTAL Wouri 2": { lat: 4.0634722, lon: 9.7064056 }, // OSM node/4355986395 amenity=fuel
        "Tradex MAKEPE": { lat: 4.0838946, lon: 9.7453835 }, // OSM way/450716050 amenity=fuel
        "Tradex Ndokoti": { lat: 4.0441370, lon: 9.7431688 }, // OSM way/410212772 amenity=fuel
        "Tradex Yassa": { lat: 4.0008474, lon: 9.8049658 }, // OSM node/4413468079 amenity=fuel
        "Vision Energy": { lat: 4.0862899, lon: 9.7952900 }, // OSM node/12753139389 amenity=fuel
        // --- AJOUTS OVERPASS : ÉDUCATION ET FORMATION (506 lieux) ---
        "African Bilingual School": { lat: 4.1172256, lon: 9.5776128 }, // OSM way/368957127 amenity=school
        "African Institute of Mines": { lat: 4.0726384, lon: 9.7932629 }, // OSM way/300469436 amenity=school
        "Akala Institute": { lat: 4.0873326, lon: 9.6640676 }, // OSM way/298436037 amenity=school
        "asassa": { lat: 3.9903299, lon: 9.8047441 }, // OSM node/9967147618 amenity=college
        "Atlantic Bilingual Collège": { lat: 4.0712718, lon: 9.6505769 }, // OSM way/301575879 amenity=school
        "Auto école Moro": { lat: 4.0930537, lon: 9.6487136 }, // OSM way/298368450 amenity=school
        "auto école planète pk10": { lat: 4.0498135, lon: 9.7745587 }, // OSM way/300428309 amenity=school
        "Bakoko Congregation and school": { lat: 4.1295275, lon: 9.5803948 }, // OSM way/368957382 amenity=school
        "Bandom Michel Bilingue": { lat: 4.0489973, lon: 9.7354463 }, // OSM node/3074851760 amenity=school
        "Bilingual Foundation School Mother Berenice": { lat: 3.9950704, lon: 9.7580071 }, // OSM node/4446073935 amenity=school
        "Bilingual Kindergarden and Primary School Bonaberi": { lat: 4.0720652, lon: 9.6667543 }, // OSM way/299463745 amenity=school
        "Bilingual Nursery and Primary School": { lat: 4.0848410, lon: 9.6712608 }, // OSM way/303223910 amenity=school
        "Bright School": { lat: 4.1280063, lon: 9.5849816 }, // OSM way/363186768 amenity=school
        "CAFRAD": { lat: 4.0808737, lon: 9.6734190 }, // OSM node/4547849770 amenity=school
        "Camara Laye Groupe Scolaire Bilingue": { lat: 4.0766208, lon: 9.7688651 }, // OSM way/856735904 amenity=school
        "CBC École de Babylone": { lat: 4.0244349, lon: 9.7089492 }, // OSM node/3074851763 amenity=school
        "CEBAD": { lat: 4.0695396, lon: 9.7225432 }, // OSM node/3074851764 amenity=school
        "CEGET Bilingue de Bonaberi": { lat: 4.0817097, lon: 9.6678925 }, // OSM way/303219315 amenity=school
        "Centrale Thermique de Yassa": { lat: 3.9963032, lon: 9.8194085 }, // OSM node/9972534217 amenity=school
        "Centre de Formation Professionelle et Universitaire": { lat: 4.0295953, lon: 9.6961880 }, // OSM node/3074851775 amenity=school
        "Centre de Formation Professionnelle d'Excellence": { lat: 4.0457504, lon: 9.7312921 }, // OSM way/887285096 amenity=school
        "Centre de Formation Professionnelle d'excellence de Douala": { lat: 4.0463917, lon: 9.7316062 }, // OSM way/299881636 amenity=school
        "Centre de l'Artisanat Feminin d'AKWA CARFEM": { lat: 4.0501675, lon: 9.7042167 }, // OSM node/3074851777 amenity=school
        "Centre de Rééducation des Enfants Sourds-CRES": { lat: 4.0322967, lon: 9.7120500 }, // OSM node/4741294322 amenity=school
        "Centre Linguistique": { lat: 4.0304556, lon: 9.6881270 }, // OSM node/3074851773 amenity=school
        "Centre Linguistique Islamique du Cameroun": { lat: 4.0289696, lon: 9.6983542 }, // OSM node/3074851772 amenity=school
        "Centre Romulus et Remus": { lat: 4.0895936, lon: 9.7392765 }, // OSM node/3074851774 amenity=school
        "Centre social prive HUP-JEFI": { lat: 4.1399797, lon: 9.5927749 }, // OSM way/368957738 amenity=school
        "CES de Bomono-Bomono": { lat: 4.1551773, lon: 9.6152110 }, // OSM way/368958036 amenity=school
        "CES de Mambanda": { lat: 4.0611874, lon: 9.6649908 }, // OSM way/303165417 amenity=school
        "CETIC de DOUALA AKWA": { lat: 4.0506315, lon: 9.7042972 }, // OSM node/3074851768 amenity=school
        "CFPD": { lat: 4.0770699, lon: 9.7533302 }, // OSM node/3074851769 amenity=school
        "Charité": { lat: 4.0534069, lon: 9.7209836 }, // OSM node/3074851778 amenity=school
        "Christ the king Bilingual school": { lat: 4.0640312, lon: 9.6546922 }, // OSM node/4468111253 amenity=school
        "Christina Bilingual Primary school": { lat: 4.0903048, lon: 9.6535026 }, // OSM node/4706138390 amenity=school
        "Colbex College Bilingue de L'exactitude": { lat: 4.1007416, lon: 9.6506526 }, // OSM node/4443408464 amenity=school
        "Collège": { lat: 4.0377725, lon: 9.7229913 }, // OSM node/3074852450 amenity=school
        "Collège Alfred Saker": { lat: 4.0659826, lon: 9.7072788 }, // OSM way/457307814 amenity=school
        "Collége André Malraux": { lat: 4.0525119, lon: 9.7344386 }, // OSM node/3074852451 amenity=school
        "College Bilingue de l'unité": { lat: 4.0849555, lon: 9.6547806 }, // OSM node/4468113301 amenity=school
        "Collège Bilingue du Centre": { lat: 4.0584280, lon: 9.7235888 }, // OSM node/3074851785 amenity=school
        "Collège Bilingue Excellence Tercio": { lat: 4.0198960, lon: 9.7293274 }, // OSM node/3074851780 amenity=school
        "Collège Bilingue FO KAMGA 2": { lat: 4.0586444, lon: 9.7504512 }, // OSM node/3074851782 amenity=school
        "Collège bilingue l'orchidee": { lat: 4.0756014, lon: 9.7466432 }, // OSM node/4382170112 amenity=school
        "Collège Bilingue La Bergère": { lat: 4.0226791, lon: 9.7432091 }, // OSM way/300094752 amenity=school
        "Collège Bilingue la Perfection": { lat: 4.0053485, lon: 9.7642434 }, // OSM way/889376079 amenity=school
        "Collège Bilingue Les Rachetes": { lat: 4.0139826, lon: 9.7634888 }, // OSM node/3074851783 amenity=school
        "Collège Bilingue Mafi Lowa": { lat: 4.0001899, lon: 9.7428616 }, // OSM node/3074851784 amenity=school
        "Collège Bilingue New Look": { lat: 4.0769563, lon: 9.6584661 }, // OSM node/4440834577 amenity=school
        "Collège bilingue petit Rousseau": { lat: 4.0794921, lon: 9.6627195 }, // OSM way/298442515 amenity=school
        "College Bilingue Polyvalent de Yassa": { lat: 4.0032778, lon: 9.8047431 }, // OSM way/450597565 amenity=school
        "College Bilingue Royal-Ndogbong": { lat: 4.0650110, lon: 9.7475398 }, // OSM node/4926194422 amenity=school
        "Collège Catholique Notre Dame": { lat: 4.0429726, lon: 9.6924672 }, // OSM node/3074851790 amenity=school
        "Collège Catholique Saint Charles Boréomée": { lat: 4.0392958, lon: 9.7348892 }, // OSM node/3074851791 amenity=school
        "Collège Charles de Gaulle": { lat: 4.0861084, lon: 9.7625015 }, // OSM way/457411364 amenity=school
        "Collège Chevreul": { lat: 4.0361307, lon: 9.7330484 }, // OSM way/454412802 amenity=school
        "Collège Comeuk": { lat: 3.9812996, lon: 9.7675389 }, // OSM node/3074851794 amenity=school
        "Collège Copseco": { lat: 4.0290160, lon: 9.6996421 }, // OSM node/3074851795 amenity=school
        "Collège CPFO": { lat: 4.0302364, lon: 9.6957283 }, // OSM node/3074851788 amenity=school
        "Collège CPLN": { lat: 4.0219409, lon: 9.7357327 }, // OSM node/3074851789 amenity=school
        "Collège de l'Agape": { lat: 4.0486524, lon: 9.7359106 }, // OSM node/3074973737 amenity=school
        "Collège de la Maternité": { lat: 4.0718945, lon: 9.7327008 }, // OSM node/3074852445 amenity=school
        "Collège de la Responsabilité": { lat: 4.0283374, lon: 9.7869861 }, // OSM node/3074852446 amenity=school
        "Collège de La Salle": { lat: 4.0583382, lon: 9.7033593 }, // OSM node/3074852441 amenity=school
        "Collège de La Vallée": { lat: 3.9939691, lon: 9.7643475 }, // OSM node/3074852442 amenity=school
        "Collège de Ndogmbe": { lat: 4.0384666, lon: 9.7720862 }, // OSM node/3074852443 amenity=school
        "Collège du Levant": { lat: 4.0873774, lon: 9.6724905 }, // OSM way/303080501 amenity=school
        "Collège du Renouveau Centre Social": { lat: 4.0501491, lon: 9.7032592 }, // OSM node/3074852447 amenity=school
        "Collège Esao": { lat: 4.0408288, lon: 9.6934515 }, // OSM node/3074851798 amenity=school
        "Collège et Lycée Dominique Savio": { lat: 4.0338449, lon: 9.6909434 }, // OSM way/457736134 amenity=school
        "Collège Évangélique": { lat: 4.0327108, lon: 9.7165277 }, // OSM node/3074852449 amenity=school
        "Collège EYENGA NKONGO": { lat: 4.0717219, lon: 9.7122621 }, // OSM node/3074851797 amenity=school
        "Collège Fanon et Cesar": { lat: 3.9949610, lon: 9.7706290 }, // OSM node/3074851800 amenity=school
        "College Fosto Daniel d'Oyack": { lat: 4.0220221, lon: 9.7462202 }, // OSM way/753058630 amenity=school
        "Collège Fotso Daniel": { lat: 4.0218462, lon: 9.7459771 }, // OSM node/3074851799 amenity=school
        "Collège Henri Dumont": { lat: 4.0213055, lon: 9.7729761 }, // OSM node/3074851801 amenity=school
        "Collége Herphil": { lat: 4.0058153, lon: 9.7734055 }, // OSM way/889380725 amenity=school
        "Collège Impérial Lozena": { lat: 4.0100041, lon: 9.7597148 }, // OSM node/3074851804 amenity=school
        "Collège INTAC": { lat: 4.0740332, lon: 9.7249314 }, // OSM node/3074851802 amenity=school
        "Collège INTEG": { lat: 4.0469930, lon: 9.7010914 }, // OSM node/3074851803 amenity=school
        "Collège Kamtchoum-Ndami": { lat: 4.0374546, lon: 9.7597340 }, // OSM way/457975134 amenity=school
        "Collège King AKWA": { lat: 4.0482006, lon: 9.6991971 }, // OSM node/3074851805 amenity=school
        "Collège L'Educateur": { lat: 3.9900085, lon: 9.7729924 }, // OSM node/3074968599 amenity=school
        "Collège La Conquette": { lat: 4.0678880, lon: 9.7557972 }, // OSM node/3074851808 amenity=school
        "Collège La Roche": { lat: 4.0435314, lon: 9.7508650 }, // OSM node/3074851809 amenity=school
        "Collège Lamartine Cefop": { lat: 4.0902874, lon: 9.6585459 }, // OSM way/303078558 amenity=school
        "Collège Le Nil": { lat: 4.0826304, lon: 9.7737932 }, // OSM node/3074851810 amenity=school
        "Collège Les Conquerants COL-CO": { lat: 4.0219743, lon: 9.7455262 }, // OSM node/3074851811 amenity=school
        "Collège Libermann": { lat: 4.0457521, lon: 9.6927961 }, // OSM way/299547386 amenity=school
        "Collège Mahoua Tachomkam": { lat: 4.0004167, lon: 9.7608201 }, // OSM node/3074851814 amenity=school
        "Collège Maître Fotso": { lat: 4.0137358, lon: 9.7701347 }, // OSM node/3074851815 amenity=school
        "Collège MALANGUÉ": { lat: 4.0681493, lon: 9.7596741 }, // OSM node/3074851813 amenity=school
        "Collège Manga et Sarah": { lat: 4.0166351, lon: 9.7978195 }, // OSM node/4447581350 amenity=school
        "Collège Moderne Bilingue l'Étoile": { lat: 4.0862045, lon: 9.7631220 }, // OSM way/457411363 amenity=school
        "Collège Pascal Tohoua KAMGA": { lat: 4.0582867, lon: 9.7529305 }, // OSM node/3074851817 amenity=school
        "Collège Pilote Bilingue de KOTTO": { lat: 4.0893955, lon: 9.7547629 }, // OSM node/3074851818 amenity=school
        "Collège Polyvalent BÉPANDA": { lat: 4.0743435, lon: 9.7229556 }, // OSM node/3074851820 amenity=school
        "Collège Polyvalent Bilingue Baho": { lat: 4.0824643, lon: 9.7343597 }, // OSM way/480005581 amenity=school
        "Collège Polyvalent de DOUALA": { lat: 4.0398707, lon: 9.6976149 }, // OSM node/3074851824 amenity=school
        "Collège Polyvalent Deogratias": { lat: 4.0353621, lon: 9.7803431 }, // OSM node/3074851821 amenity=school
        "Collège Polyvalent Maria Goretti": { lat: 4.0301985, lon: 9.7068213 }, // OSM node/3074851822 amenity=school
        "Collège Polyvalent Sainte Louise": { lat: 3.9879047, lon: 9.7649020 }, // OSM node/3074851823 amenity=school
        "Collège Pozam": { lat: 4.0148180, lon: 9.7273585 }, // OSM way/449567803 amenity=school
        "Collège Prime Agnesseau": { lat: 4.0288078, lon: 9.7602728 }, // OSM node/3074851826 amenity=school
        "Collège Privé La Manne": { lat: 3.9896201, lon: 9.7648778 }, // OSM node/3074851827 amenity=school
        "Collège Privé Laïc André Nguebong": { lat: 4.0193371, lon: 9.7689493 }, // OSM node/3074851771 amenity=school
        "Collège Privé Laïc Bilingue Saint-Benoît": { lat: 4.0937927, lon: 9.6211233 }, // OSM way/448335124 amenity=school
        "Collège privé laic saint emile": { lat: 4.0617251, lon: 9.6550347 }, // OSM node/4468111259 amenity=school
        "Collège Privé Moungang": { lat: 4.0188289, lon: 9.7551139 }, // OSM node/3074851828 amenity=school
        "Collège Privé NKOUALONG": { lat: 4.0763841, lon: 9.8035965 }, // OSM node/3074851829 amenity=school
        "College prive Sainte Marthe": { lat: 4.0269891, lon: 9.7285818 }, // OSM way/299831363 amenity=school
        "Collège Privée la Cadenelle": { lat: 4.0527198, lon: 9.7713990 }, // OSM node/3074851830 amenity=school
        "Collège Protestant Emilie Saker": { lat: 4.0543786, lon: 9.7022789 }, // OSM way/458336331 amenity=school
        "College Saint Esprit": { lat: 4.0429806, lon: 9.6925119 }, // OSM way/299550573 amenity=school
        "Collège Saint Joseph Bassa": { lat: 4.0510162, lon: 9.7744286 }, // OSM node/3074851832 amenity=school
        "Collège Saint Michel": { lat: 4.0383093, lon: 9.7266516 }, // OSM way/301197653 amenity=school
        "Collège St. Laurent Ndogpassi III": { lat: 4.0126289, lon: 9.7545468 }, // OSM node/3074852433 amenity=school
        "Collège Ste. Marthe": { lat: 4.0269864, lon: 9.7289870 }, // OSM node/3074852435 amenity=school
        "Collège Tcheuffa Fils": { lat: 4.0888324, lon: 9.6560634 }, // OSM way/303079503 amenity=school
        "Complex bilingue": { lat: 4.0836765, lon: 9.6531916 }, // OSM node/4444144974 amenity=school
        "complexe de coeur": { lat: 4.0863428, lon: 9.7521378 }, // OSM way/300246918 amenity=school
        "Complexe Scolaire Bilingue l'ébène de Yassa": { lat: 3.9907844, lon: 9.8152393 }, // OSM way/966733025 amenity=school
        "Complexe Scolaire de la Liberté": { lat: 4.0338203, lon: 9.7459033 }, // OSM node/3074852455 amenity=school
        "Complexe Scolaire INFA": { lat: 4.0381176, lon: 9.7569462 }, // OSM way/457975139 amenity=school
        "Complexe Scolaire les Bassons": { lat: 4.0769491, lon: 9.7739472 }, // OSM node/3074852456 amenity=school
        "Copkoto Collège": { lat: 4.0029500, lon: 9.7431258 }, // OSM node/3074851770 amenity=school
        "crêche": { lat: 4.0867841, lon: 9.7512411 }, // OSM node/4382170124 amenity=school
        "Crêche Cocotchou": { lat: 4.0881205, lon: 9.7679968 }, // OSM way/300385825 amenity=kindergarten
        "Crèche et Maternelle": { lat: 4.0299977, lon: 9.6961841 }, // OSM node/3074852459 amenity=school
        "Crêche Gifted Kids": { lat: 4.0861732, lon: 9.7506631 }, // OSM way/300193649 amenity=kindergarten
        "Crèche Le Mérite": { lat: 3.9964354, lon: 9.7721249 }, // OSM node/3074852457 amenity=school
        "Crèche Maternelle Primaire": { lat: 4.0220580, lon: 9.6973531 }, // OSM node/3074852458 amenity=school
        "Divine International College of Wisdom": { lat: 4.0608107, lon: 9.7227816 }, // OSM way/299769315 amenity=school
        "Divine Vision English Nursarry and Primary School": { lat: 4.0742883, lon: 9.6657524 }, // OSM way/298442669 amenity=school
        "Down Nursery School": { lat: 4.0809640, lon: 9.7721384 }, // OSM node/3074852461 amenity=school
        "EACH": { lat: 4.0387476, lon: 9.7117209 }, // OSM node/3074852462 amenity=school
        "Écoele princess": { lat: 4.0737569, lon: 9.6566025 }, // OSM node/4441800676 amenity=school
        "Ecole Adventiste": { lat: 4.0377406, lon: 9.6935052 }, // OSM node/967892146 amenity=school
        "École Américaine": { lat: 4.0231522, lon: 9.7034611 }, // OSM node/3074852835 amenity=school
        "École Bilingue Américaine": { lat: 4.0922644, lon: 9.8010650 }, // OSM node/3074852836 amenity=school
        "Ecole Bilingue Arc-en-ciel": { lat: 4.0979867, lon: 9.5772113 }, // OSM way/368956747 amenity=school
        "École bilingue de l'estuaire": { lat: 4.0805517, lon: 9.6501243 }, // OSM node/4468113305 amenity=school
        "ECOLE BILINGUE DU SOLEIL": { lat: 4.0792501, lon: 9.7896737 }, // OSM way/300470178 amenity=school
        "Ecole bilingue la Persévérance Plus": { lat: 4.0140906, lon: 9.7479578 }, // OSM node/3424944544 amenity=school
        "École Bilingue la Pouponnière d'AKWA": { lat: 4.0435656, lon: 9.7123391 }, // OSM node/3074974224 amenity=school
        "École Bilingue la Pouponnière d&apos;AKWA": { lat: 4.0435656, lon: 9.7123391 }, // OSM node/3074852840 amenity=school
        "École bilingue la sagesse": { lat: 4.1020698, lon: 9.6461286 }, // OSM node/4472439395 amenity=school
        "École Bilingue Le Grand Monde": { lat: 4.0668768, lon: 9.7608266 }, // OSM node/3074852837 amenity=school
        "École bilingue martin luther king": { lat: 4.0754308, lon: 9.7281250 }, // OSM node/4397257005 amenity=kindergarten
        "École Bilingue Nouvel Espoir": { lat: 4.0519879, lon: 9.7393010 }, // OSM node/7075544885 amenity=school
        "École Bilingue Primaire Maternelle": { lat: 4.0531704, lon: 9.6938117 }, // OSM node/3074852838 amenity=school
        "École Bilingue St Vladimir": { lat: 4.0619007, lon: 9.7663386 }, // OSM node/3074852839 amenity=school
        "École Catholique Bilingue Notre Dame": { lat: 4.0429653, lon: 9.6920386 }, // OSM node/3074852845 amenity=school
        "École Catholique de Ndogbong": { lat: 4.0591552, lon: 9.7465220 }, // OSM node/3074852849 amenity=school
        "École Catholique de Newtown Aéroport": { lat: 4.0132512, lon: 9.7273876 }, // OSM node/3074852850 amenity=school
        "École Catholique Notre Dame de Lourdes de Japoma": { lat: 4.0317028, lon: 9.7952057 }, // OSM node/3074852846 amenity=school
        "École Catholique St. Kisito de Bépanda": { lat: 4.0522297, lon: 9.7224784 }, // OSM node/3074852848 amenity=school
        "École CEBEC": { lat: 4.0209851, lon: 9.7336781 }, // OSM node/3074852844 amenity=school
        "École CEBEC Bépanda": { lat: 4.0546521, lon: 9.7247189 }, // OSM node/3074852843 amenity=school
        "Ecole D'excellence Primaire": { lat: 3.9963711, lon: 9.7647781 }, // OSM node/4446073910 amenity=school
        "École de Football des Brasseries du Cameroun": { lat: 4.0434086, lon: 9.7442341 }, // OSM node/3074852952 amenity=school
        "École de la Paix de Dieu": { lat: 4.0618560, lon: 9.7890581 }, // OSM node/3074852953 amenity=school
        "École du pneu": { lat: 4.0861505, lon: 9.6601887 }, // OSM way/298444445 amenity=school
        "École emiraie": { lat: 4.0104666, lon: 9.7992497 }, // OSM way/447686502 amenity=kindergarten
        "Ecole Genie Civile": { lat: 4.0343013, lon: 9.7853605 }, // OSM node/3074852495 amenity=school
        "École Henri Dumont": { lat: 4.0254917, lon: 9.7731078 }, // OSM node/3074852852 amenity=school
        "École La Colombe de BOKO": { lat: 3.9895424, lon: 9.7583964 }, // OSM node/3074852853 amenity=school
        "École La Conscience de BOKO": { lat: 3.9937347, lon: 9.7639131 }, // OSM node/3074852854 amenity=school
        "École La Prévoyance de MAKÉPÉ": { lat: 4.0701158, lon: 9.7370502 }, // OSM node/3074852857 amenity=school
        "École la trinité": { lat: 4.0266347, lon: 9.7926385 }, // OSM node/4447581357 amenity=school
        "École Les Amis de Jesus": { lat: 4.0917842, lon: 9.7392626 }, // OSM node/3074852858 amenity=school
        "Ecole maternelle Bonamoussadi": { lat: 4.0964495, lon: 9.7393095 }, // OSM way/900485481 amenity=kindergarten
        "École Maternelle Cité des Palmiers": { lat: 4.0566469, lon: 9.7615162 }, // OSM node/3074852865 amenity=school
        "École maternelle de Bonendale": { lat: 4.1153286, lon: 9.6523020 }, // OSM way/301577577 amenity=school
        "École Maternelle Dominique Savio": { lat: 4.0369770, lon: 9.6833350 }, // OSM way/457736128 amenity=kindergarten
        "École Maternelle et Primaire Bilingue St. Augustin": { lat: 4.0838626, lon: 9.7647372 }, // OSM node/3074852870 amenity=school
        "École Maternelle et Primaire Les Vainqueurs": { lat: 3.9938126, lon: 9.7628145 }, // OSM node/3074852871 amenity=school
        "École Maternelle La Gloire": { lat: 3.9998823, lon: 9.7518837 }, // OSM node/3074852866 amenity=school
        "école maternelle lili": { lat: 4.0968402, lon: 9.7389807 }, // OSM node/5843031285 amenity=school
        "École maternelle monelle": { lat: 4.1015079, lon: 9.6451067 }, // OSM node/4472439396 amenity=school
        "École maternelle petir rousseau": { lat: 4.0796864, lon: 9.6633422 }, // OSM way/298442486 amenity=school
        "Ecole Maternelle Publique Bojongo": { lat: 4.0868237, lon: 9.6204435 }, // OSM way/364139592 amenity=school
        "Ecole Maternelle Publique de Bekoko": { lat: 4.1147392, lon: 9.5767866 }, // OSM way/368957056 amenity=school
        "École Maternelle Publique de Bilongue": { lat: 4.0150230, lon: 9.7394305 }, // OSM node/3074852868 amenity=school
        "École Maternelle Saint Raymond": { lat: 4.0315746, lon: 9.7174338 }, // OSM node/3074852876 amenity=school
        "École MINSKEDDIES": { lat: 4.0704324, lon: 9.7144186 }, // OSM node/4393873415 amenity=kindergarten
        "École Moderne Emili-Fran": { lat: 4.0276239, lon: 9.7881195 }, // OSM node/3074852879 amenity=school
        "Ecole Motue Philomene": { lat: 4.0223482, lon: 9.7469466 }, // OSM way/753058633 amenity=school
        "École Normale d'Instituteur de l'Enseignemunt General": { lat: 4.0909253, lon: 9.7322491 }, // OSM node/3075597111 amenity=school
        "École Normale d'Instituteurs de l'Enseignement Technique de Douala": { lat: 3.9835659, lon: 9.7806886 }, // OSM way/855780552 amenity=school
        "École Petit Joss": { lat: 4.0360730, lon: 9.6837723 }, // OSM node/3074852881 amenity=school
        "École Populaire Bilingue YOYONG": { lat: 4.0662530, lon: 9.7297932 }, // OSM node/3074852882 amenity=school
        "École primaire bilingue": { lat: 4.0723942, lon: 9.6626277 }, // OSM node/4444144988 amenity=school
        "École Primaire Bilingue La Gloire": { lat: 4.0002630, lon: 9.7523030 }, // OSM node/3074852883 amenity=school
        "École primaire bilingue petit Rousseau": { lat: 4.0793116, lon: 9.6630512 }, // OSM way/298436008 amenity=school
        "École Primaire Catholique": { lat: 4.0746631, lon: 9.6735476 }, // OSM way/303175537 amenity=school
        "École Primaire Dominique Savio": { lat: 4.0260830, lon: 9.6953253 }, // OSM way/457736130 amenity=school
        "École Primaire et Maternelle Bilingue Combi 747": { lat: 3.9962276, lon: 9.7686617 }, // OSM node/3074852889 amenity=school
        "École Primaire et Maternelle Bilingue de La Régénération": { lat: 3.9953863, lon: 9.7725021 }, // OSM node/3074852891 amenity=school
        "École Primaire et Maternelle Bilingue La Jeunesse": { lat: 4.0038638, lon: 9.7442080 }, // OSM node/3074852890 amenity=school
        "Ecole Primaire et Maternelle de Bomono-ba-Jedou": { lat: 4.1565410, lon: 9.6093399 }, // OSM way/368957902 amenity=school
        "Ecole primaire et maternelle de Bonewonda Akwa Nord": { lat: 4.0749223, lon: 9.7173705 }, // OSM way/456090654 amenity=school
        "École Primaire et Maternelle du Camp Bertaut": { lat: 4.0407483, lon: 9.7070547 }, // OSM node/3074852893 amenity=school
        "École primaire et maternelle leader": { lat: 4.0983299, lon: 9.6447241 }, // OSM node/4472439394 amenity=school
        "École primaire et maternelle ndobo": { lat: 4.1074631, lon: 9.6324166 }, // OSM node/4472440864 amenity=school
        "École Primaire et Maternelle Saint Raymond": { lat: 4.0323443, lon: 9.7184888 }, // OSM node/3074852892 amenity=school
        "École Primaire Laïque Bilingüe des Nations": { lat: 4.0121266, lon: 9.7233664 }, // OSM node/3074852885 amenity=school
        "École primaire mabanda": { lat: 4.0716694, lon: 9.6634072 }, // OSM node/4444144984 amenity=school
        "Ecole primaire marternel la grâce": { lat: 4.0931658, lon: 9.7408687 }, // OSM node/4332529898 amenity=school
        "École Primaire Maternelle": { lat: 4.0328067, lon: 9.7157303 }, // OSM node/3074852886 amenity=school
        "École primaire maternelle de Nyalla": { lat: 4.0493203, lon: 9.7731956 }, // OSM way/300447202 amenity=school
        "Ecole Primaire Maternelle Mixte la Paix de Nyalla": { lat: 4.0335703, lon: 9.7840687 }, // OSM node/3074852490 amenity=school
        "Ecole primaire Mission catholique": { lat: 4.1431168, lon: 9.5913838 }, // OSM way/368957769 amenity=school
        "École Primaire St. Gerard": { lat: 4.0665003, lon: 9.7136572 }, // OSM node/3074852887 amenity=school
        "École Primaire Ste. Anne": { lat: 4.0296047, lon: 9.7097799 }, // OSM node/3074852888 amenity=school
        "École Prime Laïc de NDOGSEMBI": { lat: 4.0429450, lon: 9.7388636 }, // OSM node/3074852899 amenity=school
        "École Privé Bilingue les Oisillons": { lat: 4.0887089, lon: 9.7809941 }, // OSM node/3074974681 amenity=school
        "École Privé La Dauphine": { lat: 4.0559161, lon: 9.7499579 }, // OSM node/3074852901 amenity=school
        "École Privé Laïc Bonamoussongo": { lat: 4.0729999, lon: 9.7257753 }, // OSM node/3074852902 amenity=school
        "École Privé Laïque Ouambo Abraham": { lat: 4.0232161, lon: 9.7313036 }, // OSM node/3074852903 amenity=school
        "École Privée Alliance": { lat: 3.9955045, lon: 9.7796981 }, // OSM node/3074852904 amenity=school
        "École Privée La Fontaine II Bobongo": { lat: 4.0047625, lon: 9.7490453 }, // OSM node/3074852905 amenity=school
        "École Privée Laïque Bilingue Le Futur Monde": { lat: 4.0657814, lon: 9.6665918 }, // OSM way/303167263 amenity=school
        "École Privée Laïque La Capacité": { lat: 3.9922265, lon: 9.7477077 }, // OSM node/3074852907 amenity=school
        "École privée laïque Le Bobongo": { lat: 4.0066028, lon: 9.7473139 }, // OSM node/3255758495 amenity=school
        "École Privée Laïque Primaire et Maternelle": { lat: 4.0615342, lon: 9.7197082 }, // OSM node/3074852908 amenity=school
        "Ecole Privee les Conquerants": { lat: 4.0217196, lon: 9.7463910 }, // OSM way/753058632 amenity=school
        "Ecole privee Petit Monde": { lat: 4.0616888, lon: 9.7197904 }, // OSM node/6990209328 amenity=school
        "École Public De Yatchika": { lat: 3.9815504, lon: 9.8038626 }, // OSM node/3074852910 amenity=school
        "Ecole public du C.A.O Bepanda Omnisport": { lat: 4.0585698, lon: 9.7229354 }, // OSM node/4419001717 amenity=kindergarten
        "École Publique Bépanda-Bonewanda": { lat: 4.0718238, lon: 9.7235633 }, // OSM way/479999472 amenity=school
        "École Publique Bilingue de Bonaberi": { lat: 4.0976531, lon: 9.6566291 }, // OSM way/301583793 amenity=school
        "École Publique Bilingue Nkonjibe": { lat: 4.0802410, lon: 9.6608231 }, // OSM way/303174644 amenity=school
        "École Publique Bonadiwoto": { lat: 4.0153272, lon: 9.7284460 }, // OSM node/3074852912 amenity=school
        "École Publique Cité des Palmiers": { lat: 4.0567078, lon: 9.7607924 }, // OSM node/3074852914 amenity=school
        "École Publique d'Akwa": { lat: 4.0510448, lon: 9.7036699 }, // OSM way/457394819 amenity=school
        "École Publique d'OYAK": { lat: 4.0271617, lon: 9.7416750 }, // OSM node/3074974699 amenity=school
        "École Publique de BALI": { lat: 4.0373875, lon: 9.6975654 }, // OSM node/3074852920 amenity=school
        "École publique de Bépanda": { lat: 4.0567829, lon: 9.7209262 }, // OSM way/457402252 amenity=school
        "Ecole Publique de Bomono-ba-Mbengue": { lat: 4.1333402, lon: 9.5898911 }, // OSM way/368957432 amenity=school
        "École Publique de Bonaberi": { lat: 4.0765091, lon: 9.6708688 }, // OSM way/303174786 amenity=school
        "École Publique de Bonadoumbe": { lat: 4.0258296, lon: 9.6994321 }, // OSM node/3074852924 amenity=school
        "École Publique de Bonamatoumbe": { lat: 4.0943233, lon: 9.6699712 }, // OSM way/303079505 amenity=school
        "École Publique de Bonamikano": { lat: 4.0810881, lon: 9.6771451 }, // OSM way/303224565 amenity=school
        "École Publique de Bonamouang": { lat: 4.0832775, lon: 9.7202138 }, // OSM way/457299350 amenity=school
        "École publique de Bonendale": { lat: 4.1159350, lon: 9.6519593 }, // OSM way/301577581 amenity=school
        "Ecole Publique de Deido": { lat: 4.0651973, lon: 9.7160709 }, // OSM way/457407034 amenity=school
        "École Publique de Diboum II": { lat: 4.0115463, lon: 9.7484487 }, // OSM way/335380665 amenity=school
        "École Publique de Dubamba-Bonaloko": { lat: 4.0255717, lon: 9.7250869 }, // OSM node/3074852933 amenity=school
        "École Publique de JAPOMA": { lat: 4.0316609, lon: 9.7991759 }, // OSM node/3074852934 amenity=school
        "École Publique de la Cité SIC": { lat: 4.0509772, lon: 9.7301566 }, // OSM node/3074852945 amenity=school
        "École Publique de Logbessou": { lat: 4.0820269, lon: 9.7824054 }, // OSM way/301380525 amenity=school
        "École Publique de Ndogbong": { lat: 4.0515466, lon: 9.7477415 }, // OSM node/3074852967 amenity=school
        "École Publique de Ndogmbe": { lat: 4.0372195, lon: 9.7617743 }, // OSM way/457975140 amenity=school
        "École Publique de Ndogpassi III": { lat: 4.0019693, lon: 9.7565534 }, // OSM way/449434195 amenity=school
        "École Publique de Ndogpassi IIIB": { lat: 4.0041234, lon: 9.7463490 }, // OSM node/3074852937 amenity=school
        "École Publique de NEW BELL": { lat: 4.0330442, lon: 9.7067091 }, // OSM node/3074852940 amenity=school
        "École Publique de New Bell Bassa": { lat: 4.0297400, lon: 9.7042995 }, // OSM way/743151326 amenity=school
        "École Publique de New Deido": { lat: 4.0612751, lon: 9.7167142 }, // OSM way/301197945 amenity=school
        "École Publique de Newtown Aéroport": { lat: 4.0170565, lon: 9.7245544 }, // OSM node/3074852942 amenity=school
        "École Publique de Nkongmondo": { lat: 4.0350630, lon: 9.6996677 }, // OSM node/3074852943 amenity=school
        "École Publique de Nylon": { lat: 4.0296535, lon: 9.7274219 }, // OSM node/3074852944 amenity=school
        "École Publique Mixte de New Bell Aviation": { lat: 4.0243594, lon: 9.7111677 }, // OSM node/3074852915 amenity=school
        "École Publique Newtown Aéroport Bloc 4": { lat: 4.0102315, lon: 9.7259007 }, // OSM node/3074852916 amenity=school
        "École Publique Primaire et Maternelle GR.I et II Cité Berge": { lat: 4.0009616, lon: 9.7458686 }, // OSM node/3074852917 amenity=school
        "École Régionale de Sécurité Incendie": { lat: 4.0278768, lon: 9.7231761 }, // OSM node/13406406947 amenity=school
        "École Saint André": { lat: 4.0538771, lon: 9.7778505 }, // OSM node/3074852948 amenity=school
        "École Saint Bruno": { lat: 4.0287548, lon: 9.7246179 }, // OSM node/3074852949 amenity=school
        "École Saint Louis": { lat: 4.0879591, lon: 9.6468093 }, // OSM way/298326120 amenity=school
        "École St. Jean Bosco": { lat: 4.0448618, lon: 9.6928182 }, // OSM way/299538962 amenity=school
        "École St. Nicolas Ndogpassi II": { lat: 4.0192137, lon: 9.7599154 }, // OSM node/3074852950 amenity=school
        "École Ste. Anne": { lat: 4.0377131, lon: 9.7091149 }, // OSM node/3074852951 amenity=school
        "École sup de formation professionalle": { lat: 4.0723592, lon: 9.7178473 }, // OSM node/4397257010 amenity=kindergarten
        "École Supérieure d’Ingenieur d’Afrique Centrale": { lat: 4.0375411, lon: 9.7658629 }, // OSM node/8532225822 amenity=school
        "Écoles Publiques Annexes de Bonamoussadi": { lat: 4.0943624, lon: 9.7406499 }, // OSM way/900485478 amenity=school
        "Écoles Publiques de NDOGBONG Groupe I et II": { lat: 4.0512988, lon: 9.7474376 }, // OSM node/3074852966 amenity=school
        "Écoles Publiques de New Bell Bamileke": { lat: 4.0292639, lon: 9.7140966 }, // OSM node/3074852968 amenity=school
        "Écoles Publiques de NKOLOLOUN": { lat: 4.0364031, lon: 9.7174784 }, // OSM node/3074852969 amenity=school
        "EEC Cité Berge": { lat: 3.9973210, lon: 9.7471531 }, // OSM node/3074852463 amenity=school
        "EES Bilingue GBSS de Bobongo": { lat: 4.0084787, lon: 9.7403713 }, // OSM node/3074852464 amenity=school
        "El Shadai": { lat: 4.0727440, lon: 9.7407094 }, // OSM node/3074852496 amenity=school
        "Elidens Bilingue Nursary and Primary School Boko": { lat: 3.9967749, lon: 9.7603479 }, // OSM way/300361748 amenity=school
        "Elohim Bilingual Institute": { lat: 3.9981954, lon: 9.7654075 }, // OSM way/300397422 amenity=school
        "EMPB Les Sept Nains": { lat: 4.0182023, lon: 9.7720019 }, // OSM node/3074852465 amenity=school
        "EMPL La Bonté": { lat: 4.0235252, lon: 9.7292107 }, // OSM node/3074852466 amenity=school
        "ENIEG Écoles Maternelles Annexes": { lat: 4.0890956, lon: 9.7391698 }, // OSM node/3074852467 amenity=school
        "ENSET": { lat: 4.0569002, lon: 9.7433991 }, // OSM node/3074852470 amenity=school
        "ENTREE COLLEGE CHRISTINA": { lat: 4.0814437, lon: 9.7862078 }, // OSM node/4394185960 amenity=school
        "ENTREE ECOLE MARTERNELLE PRAMAIRE BILINGUE": { lat: 4.0793537, lon: 9.7902302 }, // OSM node/4394185964 amenity=school
        "EPB École Stakis": { lat: 4.0244894, lon: 9.7694810 }, // OSM node/3074852472 amenity=school
        "EPB NISSI": { lat: 4.0234061, lon: 9.7892009 }, // OSM node/3074852471 amenity=school
        "EPIRC": { lat: 4.0583124, lon: 9.7236409 }, // OSM node/3074852473 amenity=school
        "EPL Bilingue La RIVE": { lat: 4.0147807, lon: 9.7321711 }, // OSM node/3074852474 amenity=school
        "EPL La Béthanie": { lat: 4.0867781, lon: 9.7547836 }, // OSM node/3074852475 amenity=school
        "EPL La Destinée": { lat: 4.0243885, lon: 9.7350878 }, // OSM node/3074852476 amenity=school
        "EPL La Rose": { lat: 4.0062412, lon: 9.7629470 }, // OSM node/3074852477 amenity=school
        "EPL Lara": { lat: 4.0414068, lon: 9.7615297 }, // OSM node/3074852478 amenity=school
        "EPL Rivonia": { lat: 4.0139976, lon: 9.7626336 }, // OSM node/3074852479 amenity=school
        "EPLB": { lat: 4.0819373, lon: 9.7564664 }, // OSM node/3074852481 amenity=school
        "EPLB La Promesse": { lat: 4.0159274, lon: 9.7644259 }, // OSM node/3074852480 amenity=school
        "EPM Bilingue Le Reflet": { lat: 4.0095669, lon: 9.7521907 }, // OSM node/3074852483 amenity=school
        "EPM Bilingue LEATA": { lat: 4.0640399, lon: 9.7383309 }, // OSM node/3074852482 amenity=school
        "EPM Bilingue TOUMPING": { lat: 4.0392887, lon: 9.7711839 }, // OSM node/3074852484 amenity=school
        "EPM Joseph le Juste": { lat: 4.0381317, lon: 9.7719772 }, // OSM node/3074852485 amenity=school
        "EPM La Fontaine Diboum II": { lat: 4.0180321, lon: 9.7462102 }, // OSM node/3074852486 amenity=school
        "EPM Ste. Agnés Madagascar": { lat: 4.0261245, lon: 9.7334664 }, // OSM node/3074852487 amenity=school
        "EPMB Cornerstone": { lat: 4.0547308, lon: 9.7752020 }, // OSM node/3074852488 amenity=school
        "EPMB MAKÉPÉ MATURITÉ": { lat: 4.0567487, lon: 9.7330286 }, // OSM node/3074852489 amenity=school
        "ESG ISTA": { lat: 4.0418164, lon: 9.7540229 }, // OSM way/374542439 amenity=university
        "ESIAC": { lat: 4.0448427, lon: 9.7537857 }, // OSM node/3074852493 amenity=school
        "ETI Collège Annalité": { lat: 4.0251334, lon: 9.7415723 }, // OSM node/3074852494 amenity=school
        "Excellence": { lat: 4.1031077, lon: 9.6457739 }, // OSM way/298313616 amenity=school
        "Faculté de Génie Industriel": { lat: 4.0907298, lon: 9.8040057 }, // OSM node/4516055381 amenity=university
        "Faculté de Médecine et des Sciences Pharmaceutiques": { lat: 4.0902857, lon: 9.8019431 }, // OSM node/4516055380 amenity=university
        "Faculté des Sciences": { lat: 4.0580314, lon: 9.7406129 }, // OSM node/3074852499 amenity=school
        "Fondation Olivia GS Maternelle et Primaire Bilingue": { lat: 4.0196536, lon: 9.7701691 }, // OSM node/3074852500 amenity=school
        "Fondation Pierre Marie DJOKO": { lat: 4.0432499, lon: 9.7549413 }, // OSM node/3074852501 amenity=school
        "Fraternité Modern Bilingual NDS": { lat: 4.0642686, lon: 9.7293100 }, // OSM node/3074852502 amenity=school
        "G.B.H.S. BONASSAMA": { lat: 4.0751372, lon: 9.6860204 }, // OSM node/7816867485 amenity=school
        "Gildo Maria Comforting Catholic School Boko": { lat: 3.9924327, lon: 9.7651165 }, // OSM node/4446073960 amenity=school
        "GROUP SCOLAIR BILINGUE LES COLOMBES": { lat: 4.0796804, lon: 9.7841206 }, // OSM way/441708705 amenity=school
        "Groupe Scolaire": { lat: 4.0851252, lon: 9.7654707 }, // OSM node/3074852508 amenity=school
        "Groupe Scolaire A. Gouelle": { lat: 4.0357636, lon: 9.6832225 }, // OSM node/3074852509 amenity=school
        "Groupe Scolaire Acacias": { lat: 4.0833782, lon: 9.7262650 }, // OSM node/3074852510 amenity=school
        "Groupe Scolaire Bilingue Achouka": { lat: 3.9930895, lon: 9.7568773 }, // OSM node/3074852511 amenity=school
        "Groupe Scolaire Bilingue Bercy": { lat: 4.0041999, lon: 9.8032714 }, // OSM node/4447691247 amenity=school
        "Groupe Scolaire Bilingue BRIQUINY": { lat: 4.0921222, lon: 9.7554525 }, // OSM way/435658125 amenity=school
        "Groupe Scolaire Bilingue de la Sagesse": { lat: 4.0683321, lon: 9.7398499 }, // OSM node/3074852519 amenity=school
        "Groupe Scolaire Bilingue de Ndogpassi": { lat: 4.0070934, lon: 9.7711929 }, // OSM way/889380724 amenity=school
        "Groupe Scolaire Bilingue Émergence": { lat: 4.0628574, lon: 9.6584860 }, // OSM way/303165190 amenity=school
        "Groupe Scolaire Bilingue Ernest EYDI Juliana": { lat: 4.0346068, lon: 9.7568049 }, // OSM node/3074852513 amenity=school
        "Groupe Scolaire Bilingue ÉTOILE D'OR": { lat: 4.0288094, lon: 9.7692772 }, // OSM node/3074973811 amenity=school
        "Groupe scolaire Bilingue La Mère": { lat: 4.1264244, lon: 9.5807732 }, // OSM way/363888976 amenity=school
        "Groupe Scolaire Bilingue la nouvelle Generation de Boko": { lat: 3.9988354, lon: 9.7608886 }, // OSM node/4446073923 amenity=school
        "Groupe Scolaire Bilingue La Pentecôte de BOKO": { lat: 3.9815489, lon: 9.7674824 }, // OSM node/3074852515 amenity=school
        "Groupe Scolaire Bilingue la Reference plus": { lat: 4.0953376, lon: 9.5828728 }, // OSM way/368956902 amenity=school
        "Groupe Scolaire bilingue la reliance": { lat: 4.0835428, lon: 9.6531874 }, // OSM node/4468113302 amenity=school
        "Groupe Scolaire Bilingue Les Brebis de BOKO": { lat: 3.9946561, lon: 9.7703251 }, // OSM node/3074852516 amenity=school
        "Groupe Scolaire bilingue marseillai": { lat: 4.0868475, lon: 9.7439443 }, // OSM way/300108244 amenity=school
        "Groupe Scolaire Bilingue Nouvelle Génération de BOKO": { lat: 3.9952679, lon: 9.7583797 }, // OSM node/3074852517 amenity=school
        "Groupe Scolaire Bilingue Nyabe Bambinos": { lat: 4.0198381, lon: 9.7590162 }, // OSM node/14001148023 amenity=school
        "Groupe Scolaire Bilingue Papyrus": { lat: 4.0826100, lon: 9.7707600 }, // OSM node/13206763249 amenity=school
        "Groupe Scolaire Bilingue Primaire et Maternelle Tonji": { lat: 4.0693037, lon: 9.6613815 }, // OSM way/303167257 amenity=school
        "Groupe Scolaire Bilingue Tuedjo Maman Macho": { lat: 3.9970490, lon: 9.7575033 }, // OSM node/4446073929 amenity=school
        "Groupe Scolaire Bilingue UNIVERSEL": { lat: 4.0025184, lon: 9.7977541 }, // OSM node/4905685821 amenity=school
        "Groupe scolaire billingue la martinière": { lat: 4.0228975, lon: 9.7314173 }, // OSM node/6665818540 amenity=school
        "Groupe Scolaire Bilngue les Fotues": { lat: 4.1047083, lon: 9.6371211 }, // OSM way/448343871 amenity=school
        "Groupe Scolaire CAFRAD": { lat: 4.0687489, lon: 9.7287822 }, // OSM node/3074852521 amenity=school
        "Groupe Scolaire Charles Nguesson": { lat: 4.0704656, lon: 9.6657355 }, // OSM way/303167258 amenity=school
        "Groupe Scolaire Foeje Mandise Mambanda": { lat: 4.0708885, lon: 9.6536517 }, // OSM way/298369498 amenity=school
        "Groupe Scolaire G.S.B Monoma Mbanga Bakoko": { lat: 4.0058154, lon: 9.7951799 }, // OSM way/886714068 amenity=school
        "Groupe Scolaire La Confiance BONAMOUSSADI": { lat: 4.0992191, lon: 9.7362223 }, // OSM node/3074852522 amenity=school
        "Groupe scolaire la Différence": { lat: 4.0821126, lon: 9.7353993 }, // OSM node/7037840485 amenity=school
        "Groupe Scolaire la Madone": { lat: 4.0674001, lon: 9.8022063 }, // OSM node/3074852634 amenity=school
        "Groupe Scolaire La Paternité": { lat: 4.0415271, lon: 9.7234326 }, // OSM node/3074852523 amenity=school
        "Groupe Scolaire La Roche": { lat: 4.0813862, lon: 9.7384063 }, // OSM node/3074852524 amenity=school
        "Groupe Scolaire la TENGA": { lat: 4.0795248, lon: 9.7639000 }, // OSM node/3074852635 amenity=school
        "Groupe Scolaire Laïc Bartheregine": { lat: 3.9964435, lon: 9.7592570 }, // OSM node/4446073936 amenity=school
        "Groupe Scolaire laïc Etienne": { lat: 4.0861540, lon: 9.6548289 }, // OSM node/4468113300 amenity=school
        "Groupe Scolaire Laïque La Manne": { lat: 3.9891648, lon: 9.7651059 }, // OSM node/3074852525 amenity=school
        "Groupe Scolaire le Djione": { lat: 4.0799118, lon: 9.6565626 }, // OSM way/303164866 amenity=school
        "Groupe Scolaire le Grenier": { lat: 4.0866202, lon: 9.7817568 }, // OSM node/3074852636 amenity=school
        "Groupe Scolaire Le Plateau": { lat: 4.0248012, lon: 9.7750706 }, // OSM node/3074852527 amenity=school
        "Groupe Scolaire Moderne Bilingue": { lat: 4.0767654, lon: 9.6622590 }, // OSM way/303216689 amenity=school
        "Groupe Scolaire Moderne Bilingue WAFO": { lat: 4.0870876, lon: 9.7358176 }, // OSM node/3074852528 amenity=school
        "Groupe scolaire Moderne et Bilingue le Parfait": { lat: 4.0709165, lon: 9.6725125 }, // OSM node/4444155068 amenity=school
        "Groupe Scolaire privé laïc Bilingue Madja Boko": { lat: 3.9951895, lon: 9.7630789 }, // OSM way/300371423 amenity=school
        "Groupe Scolaire SABBAT": { lat: 4.1535109, lon: 9.5590208 }, // OSM way/363166493 amenity=school
        "Groupe Scolaire Tatie": { lat: 4.0025688, lon: 9.7665434 }, // OSM way/889376085 amenity=school
        "Groupe Scolaire Tenfa": { lat: 3.9940695, lon: 9.7691575 }, // OSM node/3074852532 amenity=school
        "GSB colette et helene": { lat: 4.1163059, lon: 9.6318676 }, // OSM node/4472464060 amenity=school
        "GSB La Recherche 2": { lat: 4.0671748, lon: 9.7588030 }, // OSM node/3074852504 amenity=school
        "GSB Le Globe": { lat: 4.0182441, lon: 9.7697456 }, // OSM node/3074852505 amenity=school
        "GSB Les Dinosaures": { lat: 4.0684387, lon: 9.7558812 }, // OSM node/3074852506 amenity=school
        "GSB Les Rois Mages": { lat: 4.1005689, lon: 9.7546616 }, // OSM node/3074852507 amenity=school
        "Happy Children": { lat: 4.0707914, lon: 9.6719976 }, // OSM way/303167408 amenity=school
        "Happy Children School": { lat: 4.0872786, lon: 9.6683449 }, // OSM way/303162874 amenity=school
        "HEC": { lat: 4.0253372, lon: 9.6916532 }, // OSM node/3074852637 amenity=school
        "Hipe University Institute": { lat: 4.0740677, lon: 9.6758084 }, // OSM node/7713402286 amenity=college
        "Holy star bilingual school": { lat: 4.0662796, lon: 9.6538594 }, // OSM node/4468111252 amenity=school
        "Home-Ateliers": { lat: 4.0363276, lon: 9.6946299 }, // OSM node/3074852639 amenity=school
        "Hôtel Piano": { lat: 4.0575142, lon: 9.6990603 }, // OSM node/3074852640 amenity=school
        "IAES Institut African des Enseignement Secondaire": { lat: 4.0279211, lon: 9.7905992 }, // OSM node/3074852641 amenity=school
        "IAI Annexe de Douala": { lat: 4.0532952, lon: 9.7335477 }, // OSM node/3074852642 amenity=school
        "IESBB": { lat: 4.0635734, lon: 9.7177022 }, // OSM node/8148524221 amenity=school
        "INS KOLOMBO": { lat: 4.0898947, lon: 9.7812238 }, // OSM way/300437826 amenity=school
        "INSAM": { lat: 4.0455434, lon: 9.7368705 }, // OSM node/3074852643 amenity=school
        "INSTAP": { lat: 4.0856440, lon: 9.7545169 }, // OSM node/3074852644 amenity=school
        "Institue Superieure des Techniques Economiques et Comptables": { lat: 4.0962796, lon: 9.5769016 }, // OSM way/368956702 amenity=college
        "institus Africain des enseignements secondaires": { lat: 4.0276297, lon: 9.7916301 }, // OSM node/4447581360 amenity=school
        "Institut Bilingue de l'Excellence": { lat: 4.0198158, lon: 9.7250256 }, // OSM node/3074852659 amenity=school
        "Institut Bilingue Nzihi": { lat: 4.0071773, lon: 9.7649005 }, // OSM node/3074852657 amenity=school
        "Institut Bilingue Tonji": { lat: 4.0690249, lon: 9.6607022 }, // OSM way/298446952 amenity=school
        "Institut d'Études Techniques": { lat: 4.0891542, lon: 9.6619211 }, // OSM way/303164451 amenity=school
        "Institut de Technologie et de Gestion": { lat: 4.0247352, lon: 9.7819415 }, // OSM node/3074852680 amenity=school
        "Institut des Sciences Economiques et Sociales": { lat: 4.0627462, lon: 9.7145560 }, // OSM node/3074852681 amenity=school
        "Institut Moderne Polyvalent": { lat: 4.0873892, lon: 9.6699654 }, // OSM way/303161508 amenity=school
        "Institut NCEASSI": { lat: 4.0307710, lon: 9.7673134 }, // OSM node/3074852660 amenity=school
        "Institut NKEUNE Polyvalent Bilingue de MAKÉPÉ": { lat: 4.0772914, lon: 9.7464618 }, // OSM node/3074852661 amenity=school
        "Institut Polyvalent de Bomono-ba-Mbengue": { lat: 4.1380525, lon: 9.5957296 }, // OSM way/368957636 amenity=college
        "Institut Polyvalent de BONAMOUSSADI": { lat: 4.0933129, lon: 9.7440530 }, // OSM node/3074852668 amenity=school
        "Institut Polyvalent La Sorbone Fondation EPABO": { lat: 4.0662719, lon: 9.7267345 }, // OSM node/3074852662 amenity=school
        "Institut Polyvalent Martin Luther King": { lat: 4.0769368, lon: 9.6664918 }, // OSM way/303218130 amenity=school
        "Institut Polyvalent Minfana": { lat: 4.0818337, lon: 9.7947999 }, // OSM way/719668484 amenity=school
        "Institut Polyvalent MITANYOU": { lat: 4.0469276, lon: 9.7349564 }, // OSM node/3074852664 amenity=school
        "Institut Polyvalent Njo Njo": { lat: 4.0243347, lon: 9.6983067 }, // OSM node/4347022089 amenity=school
        "Institut Polyvalent Ouakam Ndogpassi II": { lat: 4.0234504, lon: 9.7766879 }, // OSM node/3074852667 amenity=school
        "Institut Privé Polyvalent FOSSO IPPF": { lat: 4.0774271, lon: 9.7317085 }, // OSM node/3074852669 amenity=school
        "Institut Professionnel des Technologie Industriel": { lat: 4.0213665, lon: 9.7288675 }, // OSM node/3074852670 amenity=school
        "Institut Saint Louis": { lat: 4.0561503, lon: 9.7835604 }, // OSM node/3074852671 amenity=school
        "Institut Secondaire de Technologie": { lat: 4.0434568, lon: 9.7266710 }, // OSM way/449381557 amenity=school
        "Institut Superieur": { lat: 4.0609382, lon: 9.7136276 }, // OSM node/3074852676 amenity=school
        "Institut Superieur de Management": { lat: 4.0459193, lon: 9.6922724 }, // OSM node/3074852675 amenity=school
        "Institut Supérieur de Technologie et de Management": { lat: 4.0874312, lon: 9.6734389 }, // OSM way/303080395 amenity=school
        "Institut Supérieur des Technologies et du Design Industriel": { lat: 4.0834652, lon: 9.7805939 }, // OSM way/454357954 amenity=school
        "Institut Supérieur Evangélique des Technologies Appliquées et de Gestion": { lat: 3.9980584, lon: 9.8004786 }, // OSM way/606742367 amenity=school
        "Institut tech et prof": { lat: 4.0862380, lon: 9.6652075 }, // OSM way/298436007 amenity=school
        "Institut Technique Industriel et Commercial": { lat: 4.0381627, lon: 9.7657453 }, // OSM node/3074852677 amenity=school
        "Institut Universitaire de la Côte": { lat: 4.0591797, lon: 9.7026759 }, // OSM way/456015283 amenity=university
        "Institut Universitaire des Grandes École des tropiques (IUGET)": { lat: 4.0846742, lon: 9.7342660 }, // OSM node/6202524786 amenity=school
        "Institut Universitaire Maaron": { lat: 4.0656266, lon: 9.7080100 }, // OSM node/4534752178 amenity=school
        "Institute Universitaire et Strategique de L'estuaire": { lat: 4.0454341, lon: 9.7350172 }, // OSM way/457491873 amenity=college
        "IPBP Institut Polyvalent Bilingue Piedjou": { lat: 3.9955966, lon: 9.7845769 }, // OSM node/3074852645 amenity=school
        "IPPM": { lat: 4.0523271, lon: 9.7029652 }, // OSM node/3074852647 amenity=school
        "ISAMET": { lat: 4.0429392, lon: 9.7562762 }, // OSM node/3074852648 amenity=school
        "ISGA ISICO": { lat: 4.0649971, lon: 9.7078096 }, // OSM way/457307801 amenity=school
        "ISIG": { lat: 4.0483682, lon: 9.7002724 }, // OSM node/3074852649 amenity=school
        "ISIM": { lat: 4.0858402, lon: 9.7683953 }, // OSM way/300454187 amenity=school
        "ISMA": { lat: 4.0937431, lon: 9.7365226 }, // OSM way/435301382 amenity=school
        "ISMA RTM": { lat: 4.0415604, lon: 9.6940434 }, // OSM node/3074852650 amenity=school
        "IST UCAC": { lat: 4.0558237, lon: 9.7378939 }, // OSM node/3074852651 amenity=school
        "ISTAMA": { lat: 4.0817887, lon: 9.7292813 }, // OSM node/5178318475 amenity=school
        "ISTM École": { lat: 4.0000861, lon: 9.7612429 }, // OSM node/3074852653 amenity=school
        "ISTM Institut Supérieur de Technologie et de Management": { lat: 4.0878351, lon: 9.6733593 }, // OSM node/3073807353 amenity=school
        "ITBA Collège": { lat: 4.0099761, lon: 9.7356878 }, // OSM node/3074852654 amenity=school
        "IVAN Bilingual Primary School": { lat: 4.0914959, lon: 9.6515142 }, // OSM way/298378631 amenity=school
        "JFN Hightech University Institute": { lat: 4.0751300, lon: 9.7359695 }, // OSM node/12742097793 amenity=university
        "Kathy Nursery and Primary School": { lat: 4.0848400, lon: 9.7358956 }, // OSM way/450614578 amenity=school
        "l'aubain": { lat: 4.0812834, lon: 9.7558224 }, // OSM node/4382170120 amenity=school
        "La Bergeronette Bilingue": { lat: 4.0405740, lon: 9.7606213 }, // OSM node/3074852683 amenity=school
        "Ladybird English Primary School Bassa": { lat: 4.0308095, lon: 9.7552151 }, // OSM node/3074852684 amenity=school
        "Lauréats Modern Bilingual Secondary School": { lat: 4.0920669, lon: 9.7363893 }, // OSM way/900485475 amenity=school
        "Le Bambina": { lat: 4.0430426, lon: 9.7565178 }, // OSM node/3074852686 amenity=school
        "Le Fleuron": { lat: 4.0924018, lon: 9.6571840 }, // OSM way/303078213 amenity=school
        "Les Canaris Collège Moderne Bilingue": { lat: 4.0983261, lon: 9.7469665 }, // OSM node/3074852687 amenity=school
        "Les Laborieux GSPMB": { lat: 4.0755726, lon: 9.7659725 }, // OSM node/3074852688 amenity=school
        "Lycee Bilingue de Bekoko": { lat: 4.1154392, lon: 9.5809017 }, // OSM way/368957310 amenity=school
        "Lyceé Bilingue de Bojongo": { lat: 4.0958439, lon: 9.6248278 }, // OSM way/301575546 amenity=school
        "Lycée Bilingue de Deido": { lat: 4.0651442, lon: 9.7153335 }, // OSM way/457407033 amenity=school
        "Lycée Bilingue de NIALA": { lat: 4.0310669, lon: 9.7697680 }, // OSM node/3074852690 amenity=school
        "Lycée bilingue de sodiko": { lat: 4.1158817, lon: 9.6687932 }, // OSM way/301581202 amenity=school
        "Lycée Bilingue du Génie Militaire": { lat: 4.0448289, lon: 9.7799092 }, // OSM way/449411165 amenity=school
        "Lycée Cité des Palmiers": { lat: 4.0521881, lon: 9.7657669 }, // OSM way/459422588 amenity=school
        "Lycée d'Akwa": { lat: 4.0516683, lon: 9.7041485 }, // OSM way/457394820 amenity=school
        "Lycée d'OYAK": { lat: 4.0273010, lon: 9.7414236 }, // OSM node/3074974187 amenity=school
        "Lycée de Bonamoussadi": { lat: 4.0950734, lon: 9.7378899 }, // OSM way/457415574 amenity=school
        "Lycée de Japoma": { lat: 4.0307607, lon: 9.7997195 }, // OSM way/454357963 amenity=school
        "Lycée de MAKÉPÉ": { lat: 4.0824396, lon: 9.7578619 }, // OSM node/3074852707 amenity=school
        "Lycée de NDOGHEM": { lat: 4.0622720, lon: 9.7915920 }, // OSM node/3074852708 amenity=school
        "Lycée de New Bell": { lat: 4.0378421, lon: 9.7072257 }, // OSM way/230105343 amenity=school
        "Lycée de Nylon Brazzaville": { lat: 4.0260759, lon: 9.7273492 }, // OSM node/3074852710 amenity=school
        "Lycée de Nylon Ndogpassi": { lat: 4.0084861, lon: 9.7659855 }, // OSM way/889271790 amenity=school
        "Lycée Joss": { lat: 4.0340007, lon: 9.6863822 }, // OSM way/450654611 amenity=school
        "Lycée Polyvalent de Bonaberi": { lat: 4.0838697, lon: 9.6693693 }, // OSM way/303221785 amenity=school
        "Lycée Technique de Bonadoumbe": { lat: 4.0251537, lon: 9.6989396 }, // OSM node/3074852698 amenity=school
        "Lycée Technique de Nylon Ndogpassi": { lat: 4.0074988, lon: 9.7634735 }, // OSM way/889376078 amenity=school
        "Lycée Technique Douala Koumassi": { lat: 4.0350163, lon: 9.6923364 }, // OSM way/457960348 amenity=school
        "Lycée TSF Mongo Joseph": { lat: 4.0308894, lon: 9.7018485 }, // OSM way/402895399 amenity=school
        "Manna Bilingual School": { lat: 4.1006569, lon: 9.6264616 }, // OSM node/3046875729 amenity=school
        "Marine Marchande": { lat: 4.0424014, lon: 9.6855307 }, // OSM node/3074852712 amenity=school
        "Memory Bilingual Nursery and Primary School": { lat: 4.0788696, lon: 9.6715767 }, // OSM way/303223911 amenity=school
        "Menemo Bilingual Collège": { lat: 3.9939832, lon: 9.7712233 }, // OSM node/3074852714 amenity=school
        "Monde-Uni Bilingual School": { lat: 4.0745916, lon: 9.7522786 }, // OSM node/3074852715 amenity=school
        "Mount Sinai Anglo-Saxon Nursary and Primary School": { lat: 3.9983235, lon: 9.7604019 }, // OSM node/4446073924 amenity=school
        "Mount Zion Bilingual Nursery Primary School": { lat: 4.0732493, lon: 9.6662270 }, // OSM way/303172390 amenity=school
        "New Hope School": { lat: 4.0948013, lon: 9.7765143 }, // OSM way/441137898 amenity=school
        "Ngounou school": { lat: 4.0993287, lon: 9.6396257 }, // OSM node/5671968925 amenity=school
        "Nouveau Espoir": { lat: 4.0546687, lon: 9.7312319 }, // OSM node/3074852717 amenity=school
        "Nouvelle Expression": { lat: 4.0540664, lon: 9.6956126 }, // OSM node/3074852718 amenity=school
        "Nursery and Primary Annex St. Gerard": { lat: 4.0664757, lon: 9.7127528 }, // OSM node/3074852719 amenity=school
        "Nursery and Primary Schools": { lat: 4.0515806, lon: 9.7020801 }, // OSM node/3074852722 amenity=school
        "Orphelinat St. Jean de DEIDO": { lat: 4.0663233, lon: 9.7132272 }, // OSM node/3074852723 amenity=school
        "Peuple Nouveau": { lat: 4.0770961, lon: 9.6662236 }, // OSM way/299460815 amenity=school
        "Pneu Classical English School": { lat: 4.0920510, lon: 9.6747659 }, // OSM way/303079504 amenity=school
        "Presbyterian Secondary School of Douala": { lat: 4.0720887, lon: 9.6687386 }, // OSM way/303169449 amenity=school
        "PriVATE PRIMARY SCHOOL CLAIQUE LA JUVENILE": { lat: 4.0817768, lon: 9.7855591 }, // OSM way/300468621 amenity=school
        "Prosperity Bilingual Primary School": { lat: 4.0104921, lon: 9.7301451 }, // OSM node/3074852726 amenity=school
        "Renaissance Bilingual School": { lat: 4.0951508, lon: 9.6593215 }, // OSM way/303077693 amenity=school
        "Russia International school": { lat: 4.0811087, lon: 9.7519723 }, // OSM way/300205780 amenity=school
        "Sacred Heart College of Douala": { lat: 4.0311158, lon: 9.7069153 }, // OSM node/3074852730 amenity=school
        "Saint Louis University Institute": { lat: 4.0094547, lon: 9.7420817 }, // OSM node/13256662445 amenity=university
        "School day Care": { lat: 4.0496466, lon: 9.7397377 }, // OSM node/4416224627 amenity=school
        "Séminaire Saint Paul de Nylon": { lat: 4.0391834, lon: 9.7257695 }, // OSM node/3074852833 amenity=school
        "Seven Intel": { lat: 4.0816693, lon: 9.7277435 }, // OSM node/12752425785 amenity=university
        "SHALOM Complex EMPB": { lat: 4.0483242, lon: 9.7483956 }, // OSM node/3074852727 amenity=school
        "Sikati": { lat: 4.0017600, lon: 9.8180199 }, // OSM node/12753771684 amenity=school
        "STAF Collège": { lat: 4.0090116, lon: 9.7391341 }, // OSM node/3074852728 amenity=school
        "Step By Step school": { lat: 4.1128170, lon: 9.6275132 }, // OSM node/12442704602 amenity=school
        "UNIVERSEL Bilingual Nursery and Primary School": { lat: 4.0025433, lon: 9.7977767 }, // OSM node/4893589724 amenity=school
        "Université Catholique Saint Jérome": { lat: 4.0421838, lon: 9.6918240 }, // OSM way/299545472 amenity=college
        "Université de Douala Campus de Logbesou": { lat: 4.0918963, lon: 9.8034712 }, // OSM way/772269579 amenity=university
        "Université de Douala campus Ndog-Bong": { lat: 4.0563575, lon: 9.7435512 }, // OSM way/349873426 amenity=university
        "Université de Douala campus principal": { lat: 4.0557375, lon: 9.7344224 }, // OSM way/349869565 amenity=university
        "Université de DOUALA Écoles Doctorales": { lat: 4.0585681, lon: 9.7016532 }, // OSM node/3074852834 amenity=school
        "Valle Bilingual Nursery and Primary School": { lat: 4.0988541, lon: 9.6510183 }, // OSM way/298381761 amenity=school
        "Youpwe Bilingual School": { lat: 4.0127141, lon: 9.6995834 }, // OSM node/13067902836 amenity=school
        // --- AJOUTS OVERPASS : AUTRES LIEUX ET REPÈRES (49 lieux) ---
        "Ancien Hôpital Général": { lat: 4.0400435, lon: 9.6847592 }, // OSM way/299539855 tourism=attraction
        "Ancien Palais des Rois Bell": { lat: 4.0433941, lon: 9.6871429 }, // OSM way/294261724 tourism=attraction
        "Ancien Siège Woermann Linie": { lat: 4.0453579, lon: 9.6862640 }, // OSM way/299538892 tourism=attraction
        "Baie Modéaka": { lat: 3.9963999, lon: 9.5502331 }, // OSM node/3530862818 natural=bay
        "Biendendé": { lat: 4.1469706, lon: 9.6517226 }, // OSM way/363392243 waterway=river
        "Carrefour Baobab": { lat: 4.1038996, lon: 9.7429496 }, // OSM node/6683412087 historic=monument
        "carrefour haute tension": { lat: 4.0570887, lon: 9.7684782 }, // OSM node/14129315502 tourism=artwork
        "Castel Hall": { lat: 4.0324144, lon: 9.6945052 }, // OSM node/4340982089 tourism=attraction
        "Chambre de Commerce": { lat: 4.0450273, lon: 9.6859885 }, // OSM way/299546736 tourism=attraction
        "Crique Olga": { lat: 3.9708534, lon: 9.6599959 }, // OSM way/1024263923 waterway=river
        "Dibombari": { lat: 4.1308298, lon: 9.6845332 }, // OSM way/363392246 waterway=river
        "Dogué": { lat: 3.7780766, lon: 9.7967684 }, // OSM way/820399217 waterway=river
        "domicile": { lat: 4.0238024, lon: 9.6959526 }, // OSM node/14452498201 tourism=zoo
        "Doual'Art": { lat: 4.0435749, lon: 9.6871222 }, // OSM way/294261723 tourism=museum
        "Enongo": { lat: 4.1619362, lon: 9.7157666 }, // OSM way/363392255 waterway=river
        "Entrée Cité de la Paix": { lat: 4.0418134, lon: 9.7273215 }, // OSM node/10591293507 tourism=attraction
        "ENTREE CPRFO FOUNDATION NGOWI EMMANUEL": { lat: 4.0791829, lon: 9.7908540 }, // OSM node/4394185965 natural=beach
        "ENTREE IMEUBLE LEADER": { lat: 4.0737248, lon: 9.7925967 }, // OSM node/4394185985 natural=beach
        "ENTREE MARCHE POULET": { lat: 4.0776293, lon: 9.7935196 }, // OSM node/4394185987 natural=beach
        "Ewoulo": { lat: 4.1668836, lon: 9.6641184 }, // OSM way/363392252 waterway=river
        "General Leclerc": { lat: 4.0431095, lon: 9.6854235 }, // OSM node/4191970521 historic=memorial
        "Global Cargo": { lat: 4.0376169, lon: 9.7109063 }, // OSM node/4781209821 amenity=bicycle_parking
        "Hôpital Laquintinie": { lat: 4.0482010, lon: 9.7031028 }, // OSM node/6239332350 historic=monument
        "Kengué": { lat: 4.1626032, lon: 9.6292232 }, // OSM way/379226286 waterway=river
        "la Nouvelle Liberté": { lat: 4.0641991, lon: 9.7068508 }, // OSM node/2061315571 historic=monument
        "Le Wouri": { lat: 4.5992124, lon: 10.0087819 }, // OSM relation/6900796 waterway=river
        "lotophone": { lat: 4.0455038, lon: 9.6954921 }, // OSM node/5162744521 tourism=attraction
        "Manège": { lat: 4.0600491, lon: 9.7030885 }, // OSM node/6633294458 tourism=attraction
        "Mbandé": { lat: 3.8055520, lon: 9.8831972 }, // OSM way/792902791 waterway=river
        "Mbokoto": { lat: 4.1499890, lon: 9.6063053 }, // OSM way/363399539 waterway=river
        "Mboumboulang": { lat: 4.1784718, lon: 9.6256606 }, // OSM way/365528532 waterway=river
        "Monument Militaire": { lat: 4.0163489, lon: 9.6984440 }, // OSM node/4191970522 historic=memorial
        "Musée Maritime": { lat: 4.0386218, lon: 9.6844456 }, // OSM way/322262590 tourism=museum
        "Ndonga": { lat: 3.8064647, lon: 9.8466629 }, // OSM way/792902792 waterway=river
        "Nkongbong": { lat: 4.1502191, lon: 9.6848272 }, // OSM way/363392253 waterway=river
        "Nyonang": { lat: 3.9184277, lon: 9.7859592 }, // OSM way/96322646 waterway=river
        "Palace": { lat: 4.0482285, lon: 9.7008162 }, // OSM way/299613460 tourism=attraction
        "Parc de jeux": { lat: 4.0467260, lon: 9.6898283 }, // OSM node/6615233385 tourism=attraction
        "Piscine de Ndogbong": { lat: 4.0600352, lon: 9.7454639 }, // OSM way/458556013 tourism=attraction
        "Prince Akwa": { lat: 4.0481290, lon: 9.7005683 }, // OSM node/4191970523 historic=memorial
        "Rivière Antoine": { lat: 3.7518615, lon: 9.7460057 }, // OSM way/820184420 waterway=river
        "Rivière des chargeurs": { lat: 3.7454904, lon: 9.7310641 }, // OSM way/907540615 waterway=river
        "Roi Akwa": { lat: 4.0468204, lon: 9.7003437 }, // OSM node/4191970781 historic=memorial
        "Stade Camrail IPD": { lat: 4.0423643, lon: 9.7266640 }, // OSM node/10591293605 tourism=attraction
        "Sud-Obelisk": { lat: 4.0431652, lon: 9.6871941 }, // OSM node/2978243796 tourism=artwork
        "Tongo-Bassa": { lat: 4.0841384, lon: 9.7268707 }, // OSM way/301519432 waterway=river
        "Unknown Soldier": { lat: 4.0429231, lon: 9.6864448 }, // OSM node/4191970782 historic=memorial
        "Villa Mandessi Bell": { lat: 4.0451149, lon: 9.6885374 }, // OSM way/299543339 tourism=attraction
        "Wouri": { lat: 4.0691400, lon: 9.6550637 }, // OSM way/1162839797 waterway=river
    }
};
