const configBamenda = {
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

        lieux: {
            
        // --- MARCHÉS & ESPACES COMMERCIAUX ---
"marche principal de bamenda": { lat: 5.95383, lon: 10.1509 },
"marche alimentaire de bamenda": { lat: 5.95766, lon: 10.14755 }, "congelcam bamenda": { lat: 5.95621, lon: 10.15132 },
"Ntasen Market Below Foncha Bamenda Cameroon": { lat: 5.9788328, lon: 10.163761 },
"BBM Market Bamenda I Cameroon": { lat: 7.369721999999999, lon: 12.354721999999999 },
"Mbachongwa Food Market Bamenda Cameroon": { lat: 5.957234499999999, lon: 10.147743199999999 },
"Janna Supermarket Bamenda Cameroon": { lat: 5.9529042, lon: 10.1517647 },
"Former BDA I Market Site Bamenda Cameroon": { lat: 5.9630513, lon: 10.159121299999999 },
                // --- MARCHÉS PUBLICS (BAMENDA) - BLOC 1 ---
 "marche de ntarinkon": { lat: 5.96872, lon: 10.14337 },
 "marche principal de nkwen": { lat: 5.963158, lon: 10.16874 },
 "marche de mile 4 nkwen": { lat: 5.99286, lon: 10.18436 },
        // --- MARCHÉS PUBLICS & MARCHÉS DE PARCS (BAMENDA) - BLOC 2 ---
"marche de nkwen (yaounde park)": { lat: 5.960424, lon: 10.169202 }, "marche de mbengwi park": { lat: 5.955884, lon: 10.130364 }, "marche aux fruits (site de nkwen)": { lat: 5.974308, lon: 10.16264 },
"marche de bali (ntahturu park)": { lat: 5.97780, lon: 10.14320 },
"marche de mile 8 (muwatsu park)": { lat: 6.0102778, lon: 10.1333333 },

                // --- SUPERMARKETS & COMMERCIAL SPACES (BAMENDA) - BLOC 7 ---
        "samba market": { lat: 5.9391913, lon: 10.1604355 },
        "the bunch supamarket": { lat: 5.948008, lon: 10.1675396 },
        "njeiforbi supermarket bakery": { lat: 5.9703718, lon: 10.1749868 },
        "keth shopping complex": { lat: 5.9735928, lon: 10.1762619 },
        "E-Square Plaza Bamenda Cameroon": { lat: 5.9557321, lon: 10.1475937 },
"Khobey Business Center Bamenda Cameroon": { lat: 5.9562735, lon: 10.1523188 },
"COPIMAN Express Longrich Stockist Shopping Centre Bamenda Cameroon": { lat: 5.959708699999999, lon: 10.151488299999999 },
"Agroshopping Enterprise Bamenda Cameroon": { lat: 5.9952290999999995, lon: 10.1934585 },
"UBA-Commerce Bamenda Cameroon": { lat: 5.9994818, lon: 10.1967012 },
"Akumawah Shopping Center Bamenda Cameroon": { lat: 5.9688612, lon: 10.1425518 },
        // --- MARCHÉS ET ESPACES COMMERCIAUX DE BAMENDA - BLOC 4 ---
        "marche de ntarinkon (site food market)": { lat: 5.9545943, lon: 10.1471323 },
        "marche de bali park": { lat: 5.97780, lon: 10.14320 },
        "marche de mbengwi park": { lat: 5.955884, lon: 10.130364 },
 "Foncha Junction Market Bamenda Cameroon": { lat: 5.970498999999999, lon: 10.174968999999999 },
"Mankon Livestock Market Bamenda Cameroon": { lat: 6.0523717999999995, lon: 10.1526064 },
        // --- MARCHÉS DE QUARTIER ET ESPACES COMMERCIAUX - BLOC 5 ---
        "marche de rendezvous junction": { lat: 5.969865, lon: 10.148758 },
        "marche de hotspot junction": { lat: 5.95428, lon: 10.183893 },
        "marche de back prison": { lat: 5.942728, lon: 10.164699 },

        // --- ENGLISH-NAMED COMMERCIAL SPACES & SUPERMARKETS - BAMENDA ---
        "new life supermarket": { lat: 5.9529042, lon: 10.1517647 },
        // --- SUPERMARKETS & COMMERCIAL SPACES (BAMENDA) - BLOC 8 ---
        "earlybird group international (ebg)": { lat: 5.9894321, lon: 10.1816152 },
        "oscar shop bamenda": { lat: 5.9690917, lon: 10.1427109 },
        "vatican shopping": { lat: 5.9710, lon: 10.1540 },
        // --- SHOPPING COMPLEXES & SUPERMARKETS (BAMENDA) - BLOC 9 ---
        "menda shopping complex": { lat: 5.9840375, lon: 10.1808906 },
        "kobi plaza building": { lat: 5.9587875, lon: 10.1484844 },
        "tassa business center": { lat: 5.9580375, lon: 10.1483281 },
        "new simplicity building": { lat: 5.9694125, lon: 10.1421719 },
        "kenwood business center": { lat: 5.9805125, lon: 10.1557969 },
        "911 mini supermarket": { lat: 5.9618375, lon: 10.1515469 },
        "Amsterdam Shopping Center Bamenda Cameroon": { lat: 5.961367699999999, lon: 10.152734599999999 },
"Charity Company Ltd Bamenda Cameroon": { lat: 5.9619373, lon: 10.1674232 },
"Friendship Business Centre FBC Bamenda Cameroon": { lat: 5.9552135999999996, lon: 10.1517333 },
"Roger GPS Shop Bamenda Cameroon": { lat: 5.9383995999999994, lon: 10.1318819 },
"Mish Fashion Boutique Bamenda Cameroon": { lat: 5.973398899999999, lon: 10.176143699999999 },
        "fabulous company": { lat: 5.958 , lon: 10.14 },
            // --- COMMERCE : GRANDS MARCHÉS ET PÔLES COMMERCIAUX ---
            "Bamenda Main Market Cameroon": { lat: 5.9630513, lon: 10.159121299999999 },
"Ntarinkon Market Bamenda Cameroon": { lat: 5.968882, lon: 10.143367399999999 },
"Mile 4 Subsidiary Market Bamenda Cameroon": { lat: 5.9929375, lon: 10.184687499999999 },
"Muwatsu Market Mile 8 Mankon Bamenda": { lat: 6.0105042, lon: 10.1296983 },
"Commercial Avenue Bamenda Cameroon": { lat: 5.955472299999999, lon: 10.151565699999999 },
                // --- MARCHÉS ET MARCHÉS INTERNES AUX AGENCES DE TRANSPORT ---
        "tarikum market strit": { lat: 5.9699375, lon: 10.1451875 },
        "marche interne de vatican express": { lat: 5.9615625, lon: 10.1530625 },
        "marche interne de guaranti express": { lat: 5.9605625, lon: 10.1493125 },
        "marche interne de moghamo express": { lat: 5.9595625, lon: 10.1566875 },
        "marche interne de mondial express": { lat: 5.9618125, lon: 10.1508125 },
        "marche interne de nso boyz express": { lat: 5.9890625, lon: 10.1831875 },
        "marche interne de symbol of unity express": { lat: 5.9524375, lon: 10.1470625 },
        "Amour Mezam Express Market Bamenda Cameroon": { lat: 5.9679645, lon: 10.1719267 },
"Bamenda Regional Handicraft Village Mile 4 Nkwen": { lat: 5.9842454, lon: 10.186185799999999 },
// --- SANTÉ ---
        "hopital regional de bamenda": { lat: 5.95548, lon: 10.14415 },
        "st louis clinic": { lat: 5.98117, lon: 10.17944 },
                // --- SANTÉ : HÔPITAUX, POLYCLINIQUES ET CLINIQUES DE BAMENDA ---
        "bamenda polyclinic": { lat: 5.9459, lon: 10.13937 },
        "military hospital up station bamenda": { lat: 5.9524759, lon: 10.1691609 },
        "pmi district hospital bamenda (nkwen)": { lat: 5.9676649, lon: 10.1728875 },
        "st francis of assisi hospital ntasen": { lat: 5.9903558, lon: 10.1547022 },
        "the matins hospital": { lat: 5.9735789, lon: 10.1785116 },
        "mezam polyclinic": { lat: 5.948872, lon: 10.1454174 },
        "ringland medical": { lat: 5.9791453, lon: 10.1657596 },
        "the people's health clinic bamenda": { lat: 5.9630513, lon: 10.1591213 },
                // --- SANTÉ : HÔPITAUX, CLINIQUES ET CENTRES MÉDICAUX DE BAMENDA - BLOC SUIVANT ---
        "st blaise catholic hospital": { lat: 5.9491875, lon: 10.1569375 },
        "saint mary soledad catholic hospital": { lat: 5.9704375, lon: 10.1311875 },
        "mendankwe district hospital": { lat: 5.9350625, lon: 10.1380625 },
        "presbyterian hospital new acha annex": { lat: 5.9640625, lon: 10.1583125 },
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
                // --- SANTÉ : CLINIQUES ET CENTRES MÉDICAUX DE BAMENDA - BLOC SUIVANT ---
        "bamenda station polyclinic (adeso clinic)": { lat: 5.9524375, lon: 10.1691875 },
        "holistic community health centre nkwen": { lat: 5.9639375, lon: 10.1635625 },
        "immaculate conception catholic medical center": { lat: 5.9404375, lon: 10.1398125 },
        // --- SANTÉ : ÉTABLISSEMENTS HOSPITALIERS ET CENTRES MÉDICAUX DE BAMENDA ---
        "acha eye hospital bamenda": { lat: 5.9640625, lon: 10.1583125 },
        "senovia clinic": { lat: 5.9765625, lon: 10.1765625 },
        "st pedro's healthcare clinic bangshie": { lat: 5.9665625, lon: 10.1803125 },
        "doctor azang clinic": { lat: 5.9728125, lon: 10.1578125 },
        "excellence health centre": { lat: 5.9484375, lon: 10.1365625 },
        "global green health complex": { lat: 5.9928125, lon: 10.1840625 },
                    // --- SANTÉ : CLINIQUES ET CENTRES SPÉCIALISÉS DE BAMENDA ---
        "shalom clinic mile 1 upstation": { lat: 5.9630625, lon: 10.1590625 },
        "st patrick health centre (food market road)": { lat: 5.9585625, lon: 10.1493125 },
            // --- ÉDUCATION : LYCÉES PUBLICS ET GRANDS ÉTABLISSEMENTS SECONDAIRES GÉNÉRAUX ---
            
"Baptist Comprehensive High School Nkwen Bamenda": { lat: 5.960541399999999, lon: 10.164644599999999 },
"St Pauls College Nkwen Bamenda": { lat: 5.9741507, lon: 10.1807222 },
// --- ÉDUCATION : ÉTABLISSEMENTS SECONDAIRES TECHNIQUES ET PROFESSIONNELS ---
    
// --- ÉDUCATION : UNIVERSITÉS D'ÉTAT ET GRANDES ÉCOLES PUBLIQUES ---
            "The University of Bamenda Main Campus Bambili Cameroon": { lat: 6.011006699999999, lon: 10.259008 },
        // --- UNIVERSITÉS, LYCÉES & COLLÈGES ---
        "st louis university institute (bamenda)": { lat: 5.98149, lon: 10.17893 },
        "government bilingual high school (gbhs bamenda)": { lat: 5.96916, lon: 10.15725 },
        "presbyterian secondary school mankon": { lat: 5.94454, lon: 10.1451 },
                // --- ÉDUCATION : UNIVERSITÉS ET ÉTABLISSEMENTS SUPÉRIEURS ---
        "catholic university of cameroon (catuc) big mankon": { lat: 5.9495644, lon: 10.1560185 },
         "bamenda university of science and technology (bust)": { lat: 5.9950000, lon: 10.2180000 },
// --- ÉDUCATION : ÉCOLES PUBLIQUES SPÉCIALISÉES ET CENTRES DE FORMATION ---
            "National Cooperative College EFSC Bamenda": { lat: 5.9453719, lon: 10.1344849 },
"Ecole des Techniciens Medico Sanitaires Bamenda": { lat: 5.9630513, lon: 10.159121299999999 },
            "Ecole Publique Les Champions Ntenefor Up Station Bamenda": { lat: 5.952704499999999, lon: 10.175557 },
"Government Primary School Ngomgham Bamenda": { lat: 5.9750245, lon: 10.137950799999999 },
"Alfred Saker Primary School Sonac Street Bamenda": { lat: 5.9594233999999995, lon: 10.1569886 },
                // --- ÉDUCATION : ÉTABLISSEMENTS SECONDAIRES ET ÉCOLES PRIMAIRES ---
        "sacred heart college mankon": { lat: 5.97533, lon: 10.13295 },
        "cbc school manda": { lat: 5.966519, lon: 10.170580 },
        "presbyterian nursery school ntamulung church centre": { lat: 5.963051, lon: 10.159121 },
            
        // --- ÉDUCATION : LYCÉES TECHNIQUES, GÉNÉRAUX ET ÉCOLES PUBLIQUES ---
        "government technical high school bamenda (gths nkwen)": { lat: 5.9863125, lon: 10.1678125 },
        "government bilingual high school bayelle nkwen": { lat: 5.9671875, lon: 10.1786875 },
        "government bilingual high school nitob": { lat: 5.9611875, lon: 10.1400625 },
        "cetic government technical college nkeung": { lat: 5.9685625, lon: 10.1945625 },
        "government bilingual primary school bamenda": { lat: 5.9553125, lon: 10.1588125 },
        // --- ÉDUCATION : ÉTABLISSEMENTS SECONDAIRES, MATERNELLES ET SUPÉRIEURS ---
        "longla comprehensive college mankon (lcc)": { lat: 5.9708500, lon: 10.1466875 },
        "starlight college nkwen": { lat: 5.9951750, lon: 10.2184375 },
        "st michael's academy of science and arts (s.m.a.s.a) nkwen": { lat: 5.9638750, lon: 10.1765313 },
        "government nursery school bamenda station": { lat: 5.9565000, lon: 10.1598125 },
        "capitol higher institute of health sciences and beauty therapy": { lat: 5.9627135, lon: 10.1689404 },
        "solidarity higher institute of business science and technology (shibust)": { lat: 5.9526250, lon: 10.1409375 },
                // --- ÉDUCATION : NOUVELLES ÉCOLES ET INSTITUTS ---
        "catholic school njimafor": { lat: 5.9360625, lon: 10.1366875 },
        "cbc primary school mile 3 nkwen": { lat: 5.9793125, lon: 10.1805625 },
        "pauls computer higher institute of technology": { lat: 5.9913125, lon: 10.1201875 },
         // --- ÉDUCATION : ÉTABLISSEMENTS SECONDAIRES ---
        "government bilingual high school bamendankwe": { lat: 5.9385125, lon: 10.1709219 },
        "saint frederick's comprehensive high school bamenda": { lat: 5.9507625, lon: 10.1543594 },
               // --- ÉDUCATION : ÉCOLES PRIMAIRES, MATERNELLES ET COLLÈGES ---
        "government bilingual primary school old town": { lat: 5.9553625, lon: 10.1561375 },
        "presbyterian school ntamulung": { lat: 5.9686375, lon: 10.1521375 },
        "pledge bilingual nursery and primary school": { lat: 5.9549125, lon: 10.1480750 },
        "st joseph primary school big mankon": { lat: 5.9481875, lon: 10.1553563 },
        "providence kindergarten nursery and primary school": { lat: 5.9724875, lon: 10.1626375 },
        "islamic nursery and primary school old town": { lat: 5.9570625, lon: 10.1445625 },
        "government bilingual nursery and primary school mulang": { lat: 5.9729375, lon: 10.1539188 },
        "progressive comprehensive high school mankon": { lat: 5.9571625, lon: 10.1615438 },
        "our lady of lourdes college mankon": { lat: 5.9450375, lon: 10.1551688 },
        "city college of commerce mankon": { lat: 5.9593125, lon: 10.1440438 },
                // --- ÉDUCATION : INSTITUTS SUPÉRIEURS ET ÉCOLES PRIMAIRES ---
        "fonab polytechnic nkwen": { lat: 5.9836875, lon: 10.1819375 },
        "experiential higher institute of science and technology (exhist) bamenda": { lat: 5.9536875, lon: 10.1581875 },
        "educare bilingual nursery and primary school nkwen": { lat: 5.9684375, lon: 10.1719375 },
                // --- ÉDUCATION : ÉCOLES MATERNELLES ET PRIMAIRES ---
        "all saints catholic bilingual nursery and primary school bayelle": { lat: 5.9643125, lon: 10.1716875 },
        "star multipurpose nursery and primary school": { lat: 5.9533125, lon: 10.1406875 },
        "saint agnes nursery and primary school": { lat: 5.9595625, lon: 10.1568125 },
        "angels of bethany bilingual nursery and primary school abangoh": { lat: 5.9395625, lon: 10.1493125 },
                // --- ÉDUCATION : NOUVELLES ÉCOLES ET INSTITUTS GÉOLOCALISÉS ---
        "catholic school njimafor": { lat: 5.9360625, lon: 10.1366875 },
        "cbc school musang": { lat: 5.96747, lon: 10.14700 },
        "nacho bilingual comprehensive high school": { lat: 5.94239, lon: 10.15019 },
        "presbyterian secondary school nkwen": { lat: 5.99644, lon: 10.16132 },
        "government bilingual high school mankon": { lat: 6.0029353, lon: 10.1163628 },
        "taniform higher institute of learning": { lat: 5.98232, lon: 10.20018 },
        "gratitude bilingual nursery and primary school": { lat: 5.98188, lon: 10.17769 },
        "national polytechnic bamenda (mile 7 nkwen)": { lat: 6.00805, lon: 10.21710 },
        "baptist high school mankon": { lat: 5.944636, lon: 10.144603 },
                // --- ÉDUCATION : INSTITUTS ET ÉCOLES SUPPLÉMENTAIRES ---
 "st jude's higher institute of nursing and biomedical studies": { lat: 5.9457125, lon: 10.1392969 }, "standard bilingual nursery and primary school": { lat: 5.9447875, lon: 10.1422344 },
                  // --- ÉDUCATION : INSTITUTS SUPÉRIEURS ET FORMATION DES ENSEIGNANTS ---
 "laureate higher institute of business and administration (lahiba)": { lat: 5.9515875, lon: 10.1519844 },
 "government bilingual teachers training college (gbttc) bamenda": { lat: 5.9686625, lon: 10.1816406 },
 "government teachers training college (gttc) bamenda": { lat: 5.9826625, lon: 10.1707969 },
 "ifamtech higher institute of professional studies": { lat: 5.9629077, lon: 10.1657865 },
 // HIPDET — coordonnée publiée par InovEdu
"higher institute for professional development and training (hipdet)": { lat: 5.9630513, lon: 10.159121299999999 },
            
            // --- ADMINISTRATIONS ---
"conseil urbain de bamenda (bamenda urban council)": { lat: 5.97356, lon: 10.13644 },
"Governor's Office Bamenda Cameroon": { lat: 5.9521216, lon: 10.1677454 },
"Mezam Senior Divisional Officer Office Bamenda Cameroon": { lat: 5.952353899999999, lon: 10.1652527 },
"Bamenda I Council Up Station Cameroon": { lat: 7.369721999999999, lon: 12.354721999999999 },
"Bamenda II Council Mankon Cameroon": { lat: 5.9785914, lon: 10.117528 },
// --- ADMINISTRATIONS PUBLIQUES : DÉLÉGATIONS RÉGIONALES ET SERVICES PUBLICS ---
"Regional Delegation of Economy Planning MINEPAT Bamenda Cameroon": { lat: 5.950099, lon: 10.1667764 },
"Regional Delegation of Water Resources and Energy MINEE Bamenda Cameroon": { lat: 5.9524759, lon: 10.1691609 },
"Regional Delegation of Public Works MINTP Bamenda Cameroon": { lat: 5.9513365, lon: 10.1663681 },
"Regional Delegation of Public Health MINSANTE Bamenda Cameroon": { lat: 5.9537289, lon: 10.146082 },
"Regional Delegation of Urban Development and Housing MINHDU Bamenda Cameroon": { lat: 5.9493224, lon: 10.1669475 },
"Regional Delegation of Transport MINTRANSPORT Bamenda Cameroon": { lat: 5.9454629, lon: 10.169069799999999 },
"North West Regional Assembly Bamenda Cameroon": { lat: 5.9495594999999994, lon: 10.1669219 },
"Bamenda Courthouse Palais de Justice Cameroon": { lat: 5.949475199999999, lon: 10.1675034 },
"Court of First Instance Bamenda Cameroon": { lat: 5.948087999999999, lon: 10.1707404 },
"Treasury General Hôtel des Finances Bamenda Cameroon": { lat: 5.956525, lon: 10.1588817 },
"Taxation Building DGI Bamenda Cameroon": { lat: 5.9565472999999995, lon: 10.158985099999999 },
"North West Regional Delegation National Security Bamenda": { lat: 5.9512979999999995, lon: 10.165240899999999 },
"Commissariat Central Central Police Station Bamenda": { lat: 5.9553306, lon: 10.1566177 },
// --- ADMINISTRATIONS PUBLIQUES : AUTRES DÉLÉGATIONS RÉGIONALES ---
        "MINJEC Regional Delegation North West Bamenda Cameroon": { lat: 5.9524938, lon: 10.1579135 },
"Regional Delegation of Labour and Social Security Bamenda Cameroon": { lat: 5.9558155, lon: 10.159722 },
"Regional Delegation of Forestry and Wildlife MINFOF Bamenda Cameroon": { lat: 5.9500715, lon: 10.1659141 },
"Regional Delegation of Tourism and Leisure MINTOUL Bamenda Cameroon": { lat: 5.9496018, lon: 10.1668711 },
            // --- ADMINISTRATIONS PUBLIQUES : AGRICULTURE, EMPLOI, AFFAIRES SOCIALES ET POSTES ---
"Regional Delegation of Social Affairs MINAS Bamenda Cameroon": { lat: 5.9447358, lon: 10.1713372 },
"Regional Delegation of Womens Empowerment and the Family MINPROFF Bamenda Cameroon": { lat: 5.954714399999999, lon: 10.1583399 },
"Regional Delegation of Posts and Telecommunications MINPOSTEL Bamenda Cameroon": { lat: 5.9482854, lon: 10.169069799999999 },
            // --- ADMINISTRATIONS PUBLIQUES : ÉDUCATION, RECHERCHE ET ORGANISMES PUBLICS ---
"Regional Delegation of Scientific Research and Innovation MINRESI Bamenda Cameroon": { lat: 5.9486528, lon: 10.1669448 },
"APME North West Branch Office Bamenda Cameroon": { lat: 5.9539947, lon: 10.1616236 },
            // --- ADMINISTRATIONS PUBLIQUES : ÉLECTIONS, COMMUNICATION, FONCIER ET ENVIRONNEMENT ---

 "ELECAM North West Regional Delegation New Road GRA Bamenda Cameroon": { lat: 5.9603889, lon: 10.1544024 },
"ELECAM Mezam Divisional Agency Sonac Street Bamenda Cameroon": { lat: 5.9607898, lon: 10.1533088 },
"MINDCAF Regional Delegation North West Bamenda Station Cameroon": { lat: 5.9603081, lon: 10.1542581 },
            // --- ADMINISTRATIONS PUBLIQUES : AGRICULTURE, ÉLEVAGE, DÉVELOPPEMENT RURAL ET DOUANES ---
            "North West Customs Sector Sonac Street Bamenda Cameroon": { lat: 5.960119499999999, lon: 10.1542076 },
"MINADER Cooperatives Common Initiative Groups Registry Bamenda Cameroon": { lat: 5.948982399999999, lon: 10.1682319 },
"MINEPIA Regional Delegation Bamenda Cameroon": { lat: 5.9603081, lon: 10.1542581 },
"CDENO North West Development Fund Veterinary Junction Bamenda": { lat: 5.9564875, lon: 10.1601719 },
"MIDENO Ayaba Street Old Town Bamenda Cameroon": { lat: 5.953564, lon: 10.1582583 },
            // --- SERVICES PUBLICS : SÉCURITÉ SOCIALE, POSTES, TÉLÉCOMMUNICATIONS ET MÉDIAS ---
            "CNPS Centre de Prevoyance Sociale Bamenda Cameroon": { lat: 5.467257399999999, lon: 10.4175603 },
"CAMTEL Agency Commercial Avenue Bamenda Cameroon": { lat: 5.954917099999999, lon: 10.1506286 },
"CAMPOST Post Office Sonac Street Bamenda Cameroon": { lat: 5.9598581, lon: 10.155445199999999 },
"CAMPOST Post Office Up Station Bamenda Cameroon": { lat: 5.9466193999999994, lon: 10.1638995 },
"CRTV North West Regional Station Bamenda Cameroon": { lat: 5.9503075999999995, lon: 10.1672244 },
            // --- SERVICES PUBLICS : DISTRIBUTION D'EAU ET D'ÉLECTRICITÉ ---
"ENEO Bamenda Headquarters Ntarinkon Cameroon": { lat: 5.9695366, lon: 10.1377782 },
"ENEO Up Station Office Bafoussam Road Bamenda Cameroon": { lat: 5.9465008, lon: 10.1630332 },
// --- INFRASTRUCTURES PUBLIQUES : ÉQUIPEMENTS MUNICIPAUX ET ASSAINISSEMENT ---
"The Empire Group Corporation TEGCO Bamenda Cameroon": { lat: 5.9466830999999996, lon: 10.176433399999999 },
"Bamenda City Council Parking Control Office Cameroon": { lat: 5.955672, lon: 10.1509827 },
   // --- SÉCURITÉ PUBLIQUE : SECOURS, GENDARMERIE ET ADMINISTRATION PÉNITENTIAIRE ---
"Bamenda Central Prison Cameroon": { lat: 5.9425048, lon: 10.1654251 },
            // --- CULTURE ET ÉQUIPEMENTS CIVIQUES : MUSÉES, BIBLIOTHÈQUES ET CENTRES CULTURELS ---
            "Mankon Museum Mankon Palace Bamenda Cameroon": { lat: 6.0031479999999995, lon: 10.1044017 },
"Alliance Francaise de Bamenda Cameroon": { lat: 5.9577582, lon: 10.1603573 },
"Bamenda Congress Hall Bamenda Cameroon": { lat: 5.9549088, lon: 10.150193699999999 },
            
        // --- SPORTS & LOISIRS ---
        "stade municipal de bamenda": { lat: 5.95636, lon: 10.14982 },
        "prescafe bamenda": { lat: 5.95672, lon: 10.15124 },
            // --- SPORTS ET LOISIRS : ESPACES SPORTIFS ET DE RASSEMBLEMENT ---
            "Parcours Vita Ntamulung Bamenda Cameroon": { lat: 5.970256, lon: 10.1549134 },
        "Atugolah Synthetic Turf Stadium Bamenda I Cameroon": { lat: 5.956478799999999, lon: 10.1497385 },
// --- SPORTS : ACADÉMIES ET COMPLEXES DE FORMATION SPORTIVE ---
            "Yong Sports Academy Complex Mile 5 Nkwen Bamenda Cameroon": { lat: 5.9563507, lon: 10.1498672 },
            // --- CULTURE ET PATRIMOINE : CHEFFERIES TRADITIONNELLES ET PALAIS ROYAUX ---
            "Nkwen Fon's Palace Bamenda Cameroon": { lat: 5.994737499999999, lon: 10.1916406 },
"Fons Palace Bamendankwe Bamenda Cameroon": { lat: 5.9292105, lon: 10.197226899999999 },
            
        // --- BANQUES ---
        "scb cameroun bamenda": { lat: 5.95748, lon: 10.15178 },
        "afriland first bank bamenda": { lat: 5.95729, lon: 10.15179 },
            // --- BANQUES : GRANDES AGENCES BANCAIRES ET FINANCIÈRES ---
"UBA Bank Bamenda Cameroon": { lat: 5.9516553, lon: 10.1524193 },
"General Bank of Cameroon Bamenda Commercial Avenue": { lat: 5.9557262, lon: 10.1517691 },
"Union Bank of Cameroon Commercial Avenue Bamenda": { lat: 5.9587416, lon: 10.151584399999999 },
"Ecobank Bamenda Agency Commercial Avenue": { lat: 5.9587373999999995, lon: 10.1517605 },
"Banque Atlantique Bamenda Commercial Avenue": { lat: 5.9591544999999995, lon: 10.1518897 },
"BICEC Bank Bamenda Cameroon": { lat: 5.9576987, lon: 10.1513972 },
"CCA Bank Savannah Junction Bamenda": { lat: 5.9535073, lon: 10.1554068 },
        // --- LIEUX DE CULTE ---
        "eglise sainte-theresia (azire street)": { lat: 5.96315, lon: 10.14973 },
        // --- RELIGION : CATHÉDRALES, GRANDES PAROISSES ET LIEUX DE CULTE ---
"Saint Joseph Metropolitan Cathedral Mankon Bamenda": { lat: 5.9477582, lon: 10.1566229 },
"Central Mosque Bamenda Cameroon": { lat: 5.9562465, lon: 10.1568392 },
"All Saints Parish Bayelle Bamenda": { lat: 5.9643066, lon: 10.1705008 },
"Our Lady Queen of Peace Parish Njimafor Bamenda": { lat: 5.9397378, lon: 10.1394314 },
"St John the Baptist Church Foncha Street Bamenda": { lat: 5.9788393, lon: 10.1675227 },
// --- RELIGION : AUTRES GRANDES ÉGLISES PRESBYTÉRIENNES ET BAPTISTES ---
"Azire New Church PC Azire Bamenda Cameroon": { lat: 5.949212999999999, lon: 10.1464707 },
"Presbyterian Church Ngomgham Bamenda Cameroon": { lat: 5.9741661, lon: 10.129281899999999 },
"Hope Baptist Church Ndamukong Bamenda Cameroon": { lat: 5.9741111, lon: 10.1628742 },
"Presbyterian Church Ntaghem Ntambese Bamenda Cameroon": { lat: 5.9717037, lon: 10.1696508 },
"Full Gospel Bible Institute Full Gospel Hill Bamenda": { lat: 5.9800661999999996, lon: 10.1806515 },
"Full Gospel Mission Cow Street Bamenda": { lat: 5.9637768, lon: 10.1661557 },
"The Apostolic Church Ntamulung Bamenda": { lat: 5.9640754, lon: 10.1542747 },
"Bamenda Central Mosque Old Bamenda Cameroon": { lat: 5.9562465, lon: 10.1568392 },
"Immaculate Conception Shrine Abangoh Bamenda Cameroon": { lat: 5.932996999999999, lon: 10.153404 },
"Old Town Mosque Bamenda Cameroon": { lat: 5.9630513, lon: 10.159121299999999 },
            // --- PATRIMOINE ET MÉMOIRE : CIMETIÈRES ET MONUMENTS COMMÉMORATIFS ---
            "German Graves Bamenda Cameroon": { lat: 5.953087399999999, lon: 10.166703199999999 },
"Centenary Monument Bamenda near Central Prison Cameroon": { lat: 7.369721999999999, lon: 12.354721999999999 },
            // --- PATRIMOINE HISTORIQUE : FORTS ALLEMANDS ET ARCHITECTURE COLONIALE ---
"German Colonial Administrative Building Bamenda Station Cameroon": { lat: 5.9611228999999994, lon: 10.1515811 },
        // --- NATURE ET TOURISME : GRANDES CHUTES D’EAU ET CASCADES ---
        "Abi Fall Resort": { lat: 6.003312500000001, lon: 10.017312500000001 },
        // --- NATURE ET PATRIMOINE : GROTTES ET SITES SOUTERRAINS ---
            "Abongphen Cave Kedjom Keku Cameroon": { lat: 6.131003499999999, lon: 10.2599232 },
            // --- NATURE ET ENVIRONNEMENT : FORÊTS SACRÉES ET RÉSERVES FORESTIÈRES ---
            "Mankon Sacred Forest Bamenda Cameroon": { lat: 6.0025024, lon: 10.1044822 },
"Bafut Ngemba Forest Reserve Santa Cameroon": { lat: 6.0895579, lon: 10.091924299999999 },
"Bali Ngemba Forest Reserve Cameroon": { lat: 4.2202228999999996, lon: 9.1456153 },
            // --- NATURE ET PAYSAGES : BELVÉDÈRES, ESCARPEMENTS ET POINTS PANORAMIQUES ---
"Sabga Escarpment Viewpoint Cameroon": { lat: 6.0134729, lon: 10.3203215 },
"Sananga Scenic Spot Bamenda Cameroon": { lat: 5.9190362, lon: 10.177969299999999 },
"Ngoh Phana Bambili Cameroon": { lat: 5.992297, lon: 10.2594867 },
        // --- PATRIMOINE ARCHÉOLOGIQUE : SITES PRÉHISTORIQUES ET ABRIS SOUS ROCHE ---    
            "Shum Laka Archaeological Site Mbu Baforchu Santa Cameroon": { lat: 5.8581091, lon: 10.076700299999999 },
// --- TRANSPORT ET VOIRIE : GRANDS CARREFOURS ET JONCTIONS ---
            "Veterinary Junction Bamenda Cameroon": { lat: 5.9575982, lon: 10.160075599999999 },
"Ngeng Junction Bamenda Cameroon": { lat: 5.9611486, lon: 10.1619569 },
"Finance Junction Nkwen Bamenda Cameroon": { lat: 5.9591414, lon: 10.167037299999999 },
"City Chemist Roundabout Bamenda Cameroon": { lat: 5.961358499999999, lon: 10.1518225 },
// --- TRANSPORT INTERURBAIN : GRANDES GARES ROUTIÈRES ---
"Vatican Express Bus Station Sonac Street Bamenda Cameroon": { lat: 5.9615013999999995, lon: 10.1520646 },
"Guaranti Express Bus Station Food Market Road Bamenda Cameroon": { lat: 5.961602699999999, lon: 10.1528049 },
"Nso Boyz Express Mile 4 Nkwen Bamenda Cameroon": { lat: 5.9892303, lon: 10.183313499999999 },
"Moghamo Express Bus Station Sonac Street Bamenda Cameroon": { lat: 5.9598581, lon: 10.155445199999999 }, 
            // --- HÉBERGEMENT : GRANDS HÔTELS DE BAMENDA ---
"Azam Hotel Ghana Street Bamenda Cameroon": { lat: 5.9431375, lon: 10.1347344 },
"Mansfield Plaza Hotel Ayaba Road Bamenda Cameroon": { lat: 5.956951, lon: 10.158650399999999 },
"Mondial Hotel Sonac Road Bamenda Cameroon": { lat: 5.9560967, lon: 10.1606513 },
"Mawa Hotel Mile 6 Nkwen Bamenda Cameroon": { lat: 6.002090099999999, lon: 10.2070894 },
"International Hotel Commercial Avenue Bamenda Cameroon": { lat: 5.9592078, lon: 10.1511657 },
"Blue Pearl Hotel Mile 3 Nkwen Bamenda Cameroon": { lat: 5.9721063999999995, lon: 10.1762415 },
       // --- INDUSTRIE ET ÉNERGIE : GRANDES INFRASTRUCTURES ÉCONOMIQUES ---
            "MAGZI Industrial Zone Nkwen Bamenda Cameroon": { lat: 5.994737499999999, lon: 10.1916406 },
"Bamenda Domestic Gas Filling Plant Bangshie Bamendankwe Cameroon": { lat: 5.9388308, lon: 10.2061034 },
"Bamenda Thermal Power Plant Cameroon": { lat: 5.9692381999999995, lon: 10.1379182 },
"Les Brasseries du Cameroun Distribution Centre Bamenda": { lat: 5.962057799999999, lon: 10.1464819 },
            // --- INDUSTRIE ET ÉNERGIE : GRANDES INFRASTRUCTURES ÉCONOMIQUES ---
            "Bamenda LPG Filling Centre CSPH Bangshie Bamendankwe Cameroon": { lat: 5.9742048, lon: 10.1807213 },
"MAGZI Industrial Zone Bamenda Starlight Junction Nkwen Cameroon": { lat: 5.9999535999999996, lon: 10.205434799999999 },
            // --- POSTE ET TÉLÉCOMMUNICATIONS : GRANDES INFRASTRUCTURES ---
            "CAMPOST Main Post Office Sonac Street Bamenda Cameroon": { lat: 5.9598581, lon: 10.155445199999999 },
"CAMTEL Office Main Market Bamenda Cameroon": { lat: 5.954917099999999, lon: 10.1506286 },
"MTN Cameroon Bamenda Service Center Commercial Avenue": { lat: 5.9611228999999994, lon: 10.1515811 },
"Orange Cameroon Bamenda Shopping Avenue": { lat: 5.9534156, lon: 10.1520234 },
"Delegation of Posts and Telecommunications Bamenda Up Station Cameroon": { lat: 5.9482854, lon: 10.169069799999999 },
            // --- MÉDIAS : GRANDES STATIONS DE RADIO ET DE TÉLÉVISION ---
            "CRTV Bamenda North West Cameroon": { lat: 5.9503075999999995, lon: 10.1672244 },
"CBC Radio Bamenda FM 97.2 Nkwen Cameroon": { lat: 5.9605118, lon: 10.1660004 },
"CBS Radio Bamenda Cameroon": { lat: 5.9636225, lon: 10.1586777 },
"City FM Radio 88.9 Bamenda Cameroon": { lat: 5.9646089, lon: 10.1438208 },
"NDEFCAM Radio 94.9 Bamenda Cameroon": { lat: 5.962216, lon: 10.1639587 },
"Radio Hot Cocoa 94.0 Bamenda Cameroon": { lat: 5.9490697, lon: 10.1431512 },
"STAR TV Bamenda Meta Quarter Cameroon": { lat: 5.9511081, lon: 10.152175399999999 },
        // --- SANTÉ : GRANDS HÔPITAUX DE RÉFÉRENCE ET CENTRES SPÉCIALISÉS ---
            "Bamenda Regional Hospital Mbengwi Road Bamenda Cameroon": { lat: 5.9547297, lon: 10.143943499999999 },
"Ringland Medical Center Foncha Street Nkwen Bamenda Cameroon": { lat: 5.9791453, lon: 10.1657596 },
            // --- SANTÉ : HÔPITAUX PUBLICS RÉGIONAUX, GÉNÉRAUX ET DE DISTRICT ---
            "Bamenda Regional Hospital Mbengwi Road Cameroon": { lat: 5.9547297, lon: 10.143943499999999 },
"Mankon District Hospital Bamenda Cameroon": { lat: 6.0046548, lon: 10.1062257 },
            // --- SANTÉ : GRANDS LABORATOIRES ET CENTRES DE DIAGNOSTIC ---
            "Family Medical Diagnostic Laboratory Opposite Bamenda Regional Hospital": { lat: 5.9547297, lon: 10.143943499999999 },
"New Vision Medical Laboratory N11 Mankon Bamenda": { lat: 5.9594396, lon: 10.1457195 },
            // --- SANTÉ : GRANDS HÔPITAUX PRIVÉS, CONFESSIONNELS ET CENTRES MÉDICAUX ---
            "Covenant Medical Center Ndamukong Bamenda Cameroon": { lat: 5.9697637, lon: 10.1643095 },
"Abdiel Specialist Medical Centre Bamenda Cameroon": { lat: 5.9529067, lon: 10.1763204 },
            // --- SANTÉ : CENTRES DE SANTÉ PUBLICS ET INTÉGRÉS DE BAMENDA I ET II ---
            "Bamendankwe Integrated Health Centre Akefu Bamenda Cameroon": { lat: 5.963931, lon: 10.1635537 },
"Akumlam Integrated Health Centre Bamenda Cameroon": { lat: 5.960346299999999, lon: 10.1148093 },
"Atuakom Integrated Health Centre Bamenda Cameroon": { lat: 5.9449251, lon: 10.1465724 },
    
            // --- SANTÉ : CENTRES DE DIAGNOSTIC ET D'IMAGERIE MÉDICALE ---
            // --- SANTÉ : CENTRES SPÉCIALISÉS EN OPHTALMOLOGIE ---
            "Life Eye Optical Centre Azire New Church Bamenda Cameroon": { lat: 5.949745399999999, lon: 10.146848799999999 },
"Quality Eye Care Mbengwi Road Bamenda Cameroon": { lat: 5.9550103, lon: 10.1377737 },
"Tunnel Vision Optical Centre Meta Quarter Bamenda Cameroon": { lat: 5.9533993999999995, lon: 10.1489243 },
            // --- SANTÉ : CENTRES SPÉCIALISÉS EN SOINS DENTAIRES ---
            "Divine Dental Clinic Bamenda Cameroon": { lat: 5.9630513, lon: 10.159121299999999 },
"Oxy Dental Clinic Council Market Bamenda Cameroon": { lat: 5.9415629, lon: 10.1714152 },
        // --- SANTÉ : HÔPITAUX ET CENTRES MÉDICAUX PRIVÉS ET CONFESSIONNELS ---
"Gods Glory Clinic Azire Bamenda Cameroon": { lat: 5.965934, lon: 10.1335334 },
"Broadgreen Maternity Azire Bamenda Cameroon": { lat: 5.9522721999999995, lon: 10.1430173 },
"CNPS Clinic Ntamba Bamenda Cameroon": { lat: 5.9593725, lon: 10.1664841 },
            "CECDESA Clinic Mile 4 Nkwen Bamenda": { lat: 5.989364, lon: 10.181163 },
"Sisters Servants of Mary Ministers to the Sick Alakuma Mankon Bamenda": { lat: 5.9629901, lon: 10.133080399999999 },
"PHC Ntamulung Bamenda": { lat: 5.9640754, lon: 10.1542747 },
            // --- JUSTICE : GRANDES JURIDICTIONS ET INSTITUTIONS JUDICIAIRES ---
"Procureur General Chambers Bamenda Cameroon": { lat: 5.9516868, lon: 10.169764299999999 },
            
            // --- QUARTIERS ET SECTEURS POPULAIRES (BAMENDA) - BLOC 1 ---
"Alakuma Junction": { lat: 5.9710628, lon: 10.1343097 },
"Nchoubu Junction": { lat: 5.9735196, lon: 10.1279791 },
"PC Ngomgham": { lat: 5.97424805, lon: 10.129173675 },
"CS Bayelle soccer field": { lat: 5.964243037499999, lon: 10.171930324999998 },
"Bamenda Urban Council": { lat: 5.973667833333333, lon: 10.136307024999999 },
            "Bamendankwe": { lat: 5.9326578, lon: 10.1970425 },
"Mile 4 junction": { lat: 5.990921, lon: 10.18537 },
"Government school Junction": { lat: 6.0086246, lon: 10.2607462 },
"Catholic Church Bambili": { lat: 6.0097115, lon: 10.2598796 },
            // --- CARREFOURS, ROND-POINTS ET JONCTIONS MAJEURS (BAMENDA) - BLOC 1 ---
"Hospital Roundabout": { lat: 5.954207510526316, lon: 10.147067594736843 },
"Mile 2 Junction": { lat: 5.9657723, lon: 10.1695625 },
"T-junction": { lat: 5.950264, lon: 10.1524458 },
"Nangah Junction": { lat: 5.9434958, lon: 10.1379786 },
"Mile 4 junction": { lat: 5.990921, lon: 10.18537 },

"Ngeng Junction": { lat: 5.961177005263158, lon: 10.161946489473685 },
"Bamenda Regional Hospital": { lat: 5.955315635714285, lon: 10.14413224642857 },
"Bamenda Nkwen Post Office": { lat: 5.959514, lon: 10.1673217 },
"Nkwen Market":  { lat: 5.961356958333333, lon: 10.16903835 },
"Farmers House": { lat: 5.975023500000001, lon: 10.177687 },
"Ayaba Hotel":   {   lat: 5.9512591, lon: 10.1586375 },
"Bamenda III Townhall": { lat: 5.9801087850000005, lon: 10.189495834999999 },
 // --- CARREFOURS, ROND-POINTS ET JONCTIONS MAJEURS (BAMENDA) ---
"secteur mankon central (abakwa - bamenda)": { lat: 5.97473, lon: 10.05804 },
"secteur mankon ouest (axe nchoubu - alakuma)": { lat: 6.00563, lon: 10.10389 },
"axe bamenda iii (nkwen - bamenda)": { lat: 5.99056, lon: 10.18444 },
"mile 1 junction up station (up station - bamenda)": { lat: 5.94069, lon: 10.16194 },
        // --- STATIONS-SERVICE ET DÉPÔTS DE GAZ (BAMENDA) ---
 "Total Nkwen": { lat: 5.9628527, lon: 10.16812745 },
"Oilibya city chemist": { lat: 5.961594533333333, lon: 10.151321133333335 },
"Oilibya nkwen": { lat: 5.9622333, lon: 10.168072024999999 },
"MRS": { lat: 5.959291185714285, lon: 10.151408285714286 },  
            "Total": { lat: 5.9579948499999995, lon: 10.151821575 },
"Camoco": { lat: 5.932331328571429, lon: 10.158203742857143 },
        // --- HÔTELS, RESTAURANTS ET BOULANGERIES MAJEURS (BAMENDA) ---
"Ambit Hotel": { lat: 5.9561254, lon: 10.1474565 },
"Top Star Hôtel": { lat: 5.96371495, lon: 10.162992633333333 },
"Metropole Restaurant": { lat: 5.9752633, lon: 10.17766 },
"Bamenda Handicraft Cooperative Restaurant": { lat: 5.956472, lon: 10.1677246 },
            "Bamenda City Main Market": { lat: 5.953922736363637, lon: 10.150727945454543 },
"Mother Care Cafe Restaurant": { lat: 5.9634366, lon: 10.144201 },
"Doctor Azang": { lat: 5.9836417, lon: 10.135345 },
            // --- COMMISSARIATS, BRIGADES DE GENDARMERIE ET SÉCURITÉ (BAMENDA) ---
"3rd District Police Station": { lat: 5.9542097, lon: 10.1484395 },
"Comisaría de Policia": { lat: 5.908909275000001, lon: 10.036752425 },
"Up Station": { lat: 5.9499366, lon: 10.1655641 },
// --- QUARTIERS RÉSIDENTIELS & SECTEURS POPULAIRES (BAMENDA) ---
            "Mulang": { lat: 5.9784147, lon: 10.1523677 },
"PCC Azire": { lat: 5.950514621428572, lon: 10.145987442857145 },
            // --- PHARMACIES MAJEURES ET LABORATOIRES DE QUARTIER (BAMENDA) ---
"Ambit Hotel": { lat: 5.9561254, lon: 10.1474565 },
"Bamenda Handicraft Cooperative Restaurant": { lat: 5.956472, lon: 10.1677246 },
            // --- GRANDS AXES ROUTIERS ET ENTRÉES/SORTIES DE VILLE (BAMENDA) ---
"Up Station": { lat: 5.9499366, lon: 10.1655641 },
            "Alatakoh, Bamenda": { lat: 5.9634115, lon: 10.0959108 },
"Bafut Central Market": { lat: 6.0873433909090915, lon: 10.11758311818182 },
"Upstation": { lat: 5.951071288235294, lon: 10.174167276470587 },
"Veterinary junction": { lat: 5.9582398, lon: 10.160079 },
            // --- PARCS DE TRANSPORT, AGENCES DE VOYAGES ET TERMINUS URBAINS (BAMENDA) ---
           "Nkwen Park": { lat: 5.992703, lon: 10.1848591 },
            // --- MICROFINANCES, COOPÉRATIVES D'ÉPARGNE ET TRANSFERTS D'ARGENT (BAMENDA) ---
"Express Union": { lat: 5.9498949, lon: 10.1528505 },
            // --- PLACES PUBLIQUES, TRIBUNE OFFICIELLE ET MONUMENTS (BAMENDA) ---
"Mankon Palace": { lat: 6.002716921428572, lon: 10.104371700000002 },
"Bamenda Regional Handicraft Village": { lat: 5.984007833333333, lon: 10.186088933333334 },
"Museum": { lat: 6.0031518, lon: 10.1046988 },
            // --- PONTS, RIVIÈRES ET COURS D'EAU (BAMENDA) ---
            // --- CITÉS RÉSIDENTIELLES, MINI-CITÉS ET CAMPS DES FONCTIONNAIRES (BAMENDA) ---

// --- CAMPS MILITAIRES, CASERNES ET BASES DE SÉCURITÉ (BAMENDA) ---
            "12e bataillon de comandement et de soutien": { lat: 5.950445376923076, lon: 10.168659426923076 },
"Bataillon d'Intervention Rapide": { lat: 6.033065376470589, lon: 10.117764211764708 },
"Bamenda Rescue Center": { lat: 5.972973675, lon: 10.15446605 },
            
            // --- TRANSPORTS ---
        "Aéroport de Bamenda": { lat: 6.035478800000001, lon: 10.121316700000001 }
    }
}
