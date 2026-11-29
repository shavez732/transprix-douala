const configBuea = {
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
  lieux: {
    "université de buéa (entrée principale - molyko)": { lat: 4.1532, lon: 9.2923, axe: true },
    "hôpital régional de buéa (buea town)": { lat: 4.1486, lon: 9.2370, axe: true },
    "commissariat central de buéa (buea town)": { lat: 4.1570, lon: 9.2309, axe: true },
    "gare routière mile 17 (mile 17 motor park - buéa)": { lat: 4.1558, lon: 9.2952, axe: true },

        // --- ADMINISTRATIONS, MAIRIE & SERVICES PUBLICS (BUÉA) ---
    "services du gouverneur du sud-ouest (governor's office - buea town)": { lat: 4.1579, lon: 9.2290, axe: true },
    "mairie de buéa (buea council - clerks quarters)": { lat: 4.1572, lon: 9.2342, axe: true },
    "poste centrale campost de buéa (buea town)": { lat: 4.1511, lon: 9.2380, axe: true },
    "délégation régionale des transports du sud-ouest (buéa)": { lat: 4.1515, lon: 9.2355, axe: true },
        // --- ADMINISTRATIONS & SERVICES PUBLICS SUPPLÉMENTAIRES (BUÉA) ---
    "trésorerie générale de buéa (government treasury - buea town)": { lat: 4.1522, lon: 9.2382, axe: true },
    "délégation régionale de l'éducation de base du sud-ouest (buéa)": { lat: 4.1515, lon: 9.2376, axe: true },
    "tribunal / palais de justice de buéa (buea court)": { lat: 4.1567, lon: 9.2338, axe: true },
    "délégation régionale de la justice du sud-ouest (buéa)": { lat: 4.1565, lon: 9.2335, axe: true },
        // --- ADMINISTRATIONS & DÉLÉGATIONS RÉGIONALES (SUITE - BUÉA) ---
    "délégation régionale de la santé publique du sud-ouest (buéa)": { lat: 4.1522, lon: 9.2341, axe: true },
    "délégation régionale des forêts et de la faune (minfof sud-ouest - buéa)": { lat: 4.1570, lon: 9.2328, axe: true },
    "chambre d'agriculture, des pêches et de l'élevage (capef - buéa)": { lat: 4.1555, lon: 9.2342, axe: true },
    "délégation régionale des marchés publics (minmap sud-ouest - buéa)": { lat: 4.1508, lon: 9.2368, axe: true },
        // --- AUTRES ADMINISTRATIONS MAJEURES DE BUEA TOWN (SUITE) ---
    "délégation régionale de la jeunesse (minjec sud-ouest - buea town)": { lat: 4.1544, lon: 9.2367, axe: true },
    "délégation régionale des travaux publics (mintp sud-ouest - buea town)": { lat: 4.1540, lon: 9.2365, axe: true },
    "délégation régionale de la fonction publique (minfopra - long street buéa)": { lat: 4.1492, lon: 9.2375, axe: true },
    "sous-préfecture de buéa (divisional officer - mayor street)": { lat: 4.1568, lon: 9.2345, axe: true },
        // --- MARCHÉS & ESPACES COMMERCIAUX (BUÉA) ---
    "marché de muea (muea market - buéa)": { lat: 4.1713, lon: 9.3032, axe: true },
    "marché de great soppo (great soppo market - buéa)": { lat: 4.1517, lon: 9.2514, axe: true },
    "marché de buea town (market road - buéa)": { lat: 4.1611, lon: 9.2342, axe: true },
    "marché de mile 17 (mile 17 market - buéa)": { lat: 4.1502, lon: 9.3001, axe: true },
        // --- AUTRES MARCHÉS & CENTRES COMMERCIAUX (BUÉA) ---
    "marché & carrefour checkpoint (molyko - buéa)": { lat: 4.1589, lon: 9.2809, axe: true },
    "buea shopping mall (mile 16 - buéa)": { lat: 4.1538, lon: 9.2715, axe: true },
    "oic market (axe great soppo - buéa)": { lat: 4.1545, lon: 9.2465, axe: true },
    "el paso complex (molyko - buéa)": { lat: 4.1575, lon: 9.2855, axe: true },
        // --- UNIVERSITÉS, ÉCOLES SUPÉRIEURES & INSTITUTS (BUÉA) ---
    "asti - advanced school of translators and interpreters (ub molyko)": { lat: 4.1487, lon: 9.2865, axe: true },
    "cot - college of technology (université de buéa - molyko)": { lat: 4.1520, lon: 9.2905, axe: true },
    "fhs - faculty of health sciences (ub - bomaka street)": { lat: 4.1550, lon: 9.2969, axe: true },
    "catholic university institute of buea (cuib - wokoko)": { lat: 4.1584, lon: 9.2782, axe: true },
        // --- INSTITUTS SUPÉRIEURS & ÉCOLES DE FORMATION (SUITE - BUÉA) ---
    "hims buea (higher institute of management studies - molyko)": { lat: 4.1621, lon: 9.2938, axe: true },
    "biaka university institute of buea (buib - bokoko)": { lat: 4.1569, lon: 9.2740, axe: true },
    "pan african institute for development (paid-wa - buea town)": { lat: 4.1514, lon: 9.2348, axe: true },
    "landmark university college / metropolitan university (buéa)": { lat: 4.1546, lon: 9.2366, axe: true },
    
        // --- UNIVERSITÉS, INSTITUTS SUPÉRIEURS & FACULTÉS UB (SUITE - BUÉA) ---
    "hibmat university institute of buea (huib - checkpoint molyko stadium)": { lat: 4.1615, lon: 9.2805, axe: true },
    "saint monica university institute (smui - campus bulu / mile 17 nord)": { lat: 4.1825, lon: 9.3103, axe: true },
    "chitechma - chartered higher institute of technology & management (malingo molyko)": { lat: 4.1562, lon: 9.2885, axe: true },
    "hiams buea - higher institute of applied medical sciences (ntaccul mile 17)": { lat: 4.1515, lon: 9.2995, axe: true },
    "faculty of engineering and technology - fet (université de buéa - molyko)": { lat: 4.1502, lon: 9.2908, axe: true },
        // --- INSTITUTS SUPÉRIEURS MINESUP & FACULTÉS UB (SUITE - BUÉA) ---
    "redemption higher institute of biomedical & management sciences (rhibms - molyko buéa)": { lat: 4.1558, lon: 9.2865, axe: true },
    "buea polytechnic (buéa)": { lat: 4.1540, lon: 9.2520, axe: true },
    "fotabe higher institute - fhi / funic (malingo street - molyko buéa)": { lat: 4.1585, lon: 9.2915, axe: true },
    "faculty of agriculture and veterinary medicine - favm (université de buéa - molyko)": { lat: 4.1495, lon: 9.2895, axe: true },
    "higher technical teachers training college - htttc (antenne ub - molyko buéa)": { lat: 4.1510, lon: 9.2902, axe: true },

        // --- LYCÉES, COLLÈGES & ÉTABLISSEMENTS SCOLAIRES MAJEURS (BUÉA) ---
    "presbyterian comprehensive secondary school (pcss - buea town)": { lat: 4.1622, lon: 9.2340, axe: true },
    "bishop rogan minor seminary / college (small soppo - buéa)": { lat: 4.1294, lon: 9.2456, axe: true },
    "bilingual grammar school molyko (gbhs molyko - buéa)": { lat: 4.1591, lon: 9.2805, axe: true },
    "baptist high school (bhs great soppo - buéa)": { lat: 4.1517, lon: 9.2514, axe: true },
        // --- AUTRES LYCÉES & COLLÈGES TRÈS FRÉQUENTÉS (BUÉA) ---
    "government technical high school (gths molyko - buéa)": { lat: 4.1570, lon: 9.2776, axe: true },
    "government high school buea town (ghs buea town)": { lat: 4.1621, lon: 9.2377, axe: true },
    "our lady of mount carmel college muea (olmcc - buéa)": { lat: 4.1663, lon: 9.3087, axe: true },
    "inter-comprehensive high school (ichs great soppo - buéa)": { lat: 4.1528, lon: 9.2525, axe: true },
        // --- LYCÉES & COLLÈGES SUPPLÉMENTAIRES (BLOC 23A - BUÉA) ---
    "government technical high school buea (gths / lycée technique - molyko buéa)": { lat: 4.1569, lon: 9.2775, axe: true },
    "baptist high school buea (bhs - great soppo buéa)": { lat: 4.1594, lon: 9.2367, axe: true },
    "presbyterian secondary school buea (pss - buea town)": { lat: 4.1598, lon: 9.2352, axe: true },
    "inter comprehensive high school great soppo (ichs - great soppo buéa)": { lat: 4.1525, lon: 9.2535, axe: true },
    "saint bernard high school molyko (molyko - buéa)": { lat: 4.1575, lon: 9.2865, axe: true },
    "government high school bolifamba / mile 16 (ghs bolifamba - buéa)": { lat: 4.1485, lon: 9.3020, axe: true },
        // --- LYCÉES & COLLÈGES SUPPLÉMENTAIRES (BLOC 23B - CLÔTURE FINALE BUÉA) ---
    "our lady of mount carmel college muea (olmcc - muea buéa)": { lat: 4.1655, lon: 9.3075, axe: true },
    "bishop jules peeters memorial college bokwango (bokwango - buéa)": { lat: 4.1355, lon: 9.2225, axe: true },
    "st. paul's higher technical & comprehensive college bonjongo (spc bonjongo)": { lat: 4.1115, lon: 9.2170, axe: false },
    "st. theresa international bilingual comprehensive college molyko (stibccol)": { lat: 4.1542, lon: 9.2925, axe: true },
    "government high school bomaka (ghs bomaka - buéa)": { lat: 4.1575, lon: 9.3155, axe: true },
    "government high school bonjongo (ghs bonjongo - buéa)": { lat: 4.1110, lon: 9.2160, axe: false },

        // --- ÉTABLISSEMENTS SCOLAIRES MAJEURS (SUITE - BUÉA) ---
    "summerset bilingual college (subicol - checkpoint wokoko molyko)": { lat: 4.1579, lon: 9.2826, axe: true },
    "government high school bokwango (ghs bokwango - buéa)": { lat: 4.1383, lon: 9.2277, axe: true },
    "government bilingual high school muea (gbhs muea - buéa)": { lat: 4.1694, lon: 9.3047, axe: true },
    "st. joseph's college sasse (sasse - buéa)": { lat: 4.1135, lon: 9.2368, axe: false },
        // --- ÉTABLISSEMENTS SCOLAIRES & INSTITUTS SUPPLÉMENTAIRES (BLOC 7D - BUÉA) ---
    "holy child bilingual and comprehensive college (mile 17 - buéa)": { lat: 4.1546, lon: 9.3002, axe: true },
    "salvation bilingual high school (ndongo - molyko buéa)": { lat: 4.1582, lon: 9.2775, axe: true },
    "buea institute of technology (bit - malingo street molyko)": { lat: 4.1618, lon: 9.2932, axe: true },
    "government bilingual high school great soppo (gbhs great soppo)": { lat: 4.1512, lon: 9.2508, axe: true },
        // --- HÔPITAUX & CENTRES DE SANTÉ MAJEURS (BLOC 8A - BUÉA) ---
    "mount mary hospital (buea town - buéa)": { lat: 4.1575, lon: 9.2404, axe: true },
    "buea town integrated health centre (csi buea town)": { lat: 4.1542, lon: 9.2334, axe: true },
    "molyko integrated health centre (csi molyko - buéa)": { lat: 4.1606, lon: 9.2853, axe: true },
    "cma de muea (muea sub-divisional hospital - buéa)": { lat: 4.1711, lon: 9.3053, axe: true },
    // --- CLINIQUES PRIVÉES & CENTRES DE SANTÉ SUPPLÉMENTAIRES (BLOC 8B - BUÉA) ---
    "solidarity hospital (molyko checkpoint - buéa)": { lat: 4.1589, lon: 9.2809, axe: true },
    "great soppo integrated health centre (csi great soppo - buéa)": { lat: 4.1574, lon: 9.2522, axe: true },
    "saint luke's medical centre (st luke street - bokwai buéa)": { lat: 4.1657, lon: 9.2734, axe: true },
    "biaka hospital / polyclinic (biaka junction - bokoko buéa)": { lat: 4.1569, lon: 9.2740, axe: true },
    // --- FORMATIONS SANITAIRES CONFESSIONNELLES & PHARMACIES MAJEURES (BLOC 8C - BUÉA) ---
    "buea seventh-day adventist hospital (great soppo - buéa)": { lat: 4.1555, lon: 9.2604, axe: true },
    "buea health district & cross health center (bokwango - buéa)": { lat: 4.1345, lon: 9.2213, axe: true },
    "mountain pharmacy (molyko - buéa)": { lat: 4.1585, lon: 9.2835, axe: true },
    "fako pharmacy (great soppo - buéa)": { lat: 4.1530, lon: 9.2545, axe: true },
        // --- PHARMACIES MAJEURES SUPPLÉMENTAIRES (BLOC 8D - BUÉA) ---
    "enamen pharmacy (sosoliso - molyko buéa)": { lat: 4.1588, lon: 9.2827, axe: true },
    "mont zion pharmacy (molyko - buéa)": { lat: 4.1526, lon: 9.2937, axe: true },
    "royal pharmacy (great soppo - buéa)": { lat: 4.1536, lon: 9.2524, axe: true },
    "winners pharmacy (great soppo - buéa)": { lat: 4.1541, lon: 9.2577, axe: true },
        // --- STRUCTURES SANITAIRES & PHARMACIES SUPPLÉMENTAIRES (BLOC 8E - BUÉA) ---
    "amazing pharmacy (malingo street - molyko buéa)": { lat: 4.1562, lon: 9.2882, axe: true },
    "molyko hospital / international community reference health complex (incorehcc)": { lat: 4.1633, lon: 9.2887, axe: true },
    "salvation pharmacy (great soppo - buéa)": { lat: 4.1522, lon: 9.2518, axe: true },
    "professional pharmacy ltd (molyko - buéa)": { lat: 4.1580, lon: 9.2848, axe: true },
        // --- BANQUES MAJEURES DE BUÉA (BLOC 9A - BUÉA) ---
    "bicec buéa (buea town)": { lat: 4.1551, lon: 9.2320, axe: true },
    "société générale cameroun (sgc molyko - buéa)": { lat: 4.1549, lon: 9.2904, axe: true },
    "ecobank cameroun (molyko - buéa)": { lat: 4.1557, lon: 9.2896, axe: true },
    "uba cameroon (ub junction - molyko buéa)": { lat: 4.1544, lon: 9.2915, axe: true },
        // --- BANQUES & MICROFINANCES SUPPLÉMENTAIRES (BLOC 9B - BUÉA) ---
    "nfc bank (national financial credit bank - molyko buéa)": { lat: 4.1578, lon: 9.2852, axe: true },
    "cca bank (crédit communautaire d'afrique - molyko buéa)": { lat: 4.1569, lon: 9.2862, axe: true },
    "express union great soppo (soppo - buéa)": { lat: 4.1518, lon: 9.2512, axe: true },
    "express union molyko (molyko - buéa)": { lat: 4.1575, lon: 9.2885, axe: true },
        // --- OPÉRATEURS TÉLÉCOMS & BANQUES SUPPLÉMENTAIRES (BLOC 9C - BUÉA) ---
    "camtel buéa (agence buea town)": { lat: 4.1574, lon: 9.2333, axe: true },
    "mtn service center buéa (ub junction - molyko)": { lat: 4.1533, lon: 9.2915, axe: true },
    "orange cameroun molyko (ub junction - buéa)": { lat: 4.1535, lon: 9.2912, axe: true },
    "afriland first bank molyko (check point - buéa)": { lat: 4.1588, lon: 9.2812, axe: true },
        // --- ENTREPRISES PUBLIQUES & AGENCES SUPPLÉMENTAIRES (BLOC 9D - BUÉA) ---
    "eneo buéa (agence & direction régionale du sud-ouest)": { lat: 4.1529, lon: 9.2425, axe: true },
    "camwater buéa (agence & direction régionale du sud-ouest)": { lat: 4.1534, lon: 9.2454, axe: true },
    "camtel agence mile 17 road (mile 17 - buéa)": { lat: 4.1505, lon: 9.2995, axe: true },
    "cnps buéa (centre de prévoyance sociale - buea town)": { lat: 4.1560, lon: 9.2355, axe: true },
        // --- AGENCES FINANCIÈRES & POINTS DE TRANSFERT SUPPLÉMENTAIRES (BLOC 9E - BUÉA) ---
    "express exchange buea town (face marché buea town)": { lat: 4.1609, lon: 9.2345, axe: true },
    "express exchange molyko (pelikan building - buéa)": { lat: 4.1562, lon: 9.2878, axe: true },
    "banque atlantique cameroun (campus ub molyko - buéa)": { lat: 4.1525, lon: 9.2918, axe: true },
    "sce buéa (immeuble cca face parliament hotel - molyko)": { lat: 4.1572, lon: 9.2860, axe: true },
        // --- GARES ROUTIÈRES, AGENCES DE VOYAGES & POINTS DE TRANSPORT (BLOC 10A - BUÉA) ---
    "amour mezam express buéa (mile 17 - buéa)": { lat: 4.1506, lon: 9.3002, axe: true },
    "musango bus service (head office - mile 17 motor park buéa)": { lat: 4.1502, lon: 9.3001, axe: true },
    "guaranti express buéa (gare routière mile 17 - buéa)": { lat: 4.1508, lon: 9.3005, axe: true },
    "moghamo express buéa (mile 17 - buéa)": { lat: 4.1505, lon: 9.2998, axe: true },
        // --- AGENCES DE VOYAGES & GARES ROUTIÈRES SUPPLÉMENTAIRES (BLOC 10B - BUÉA) ---
    "vatican express buéa (mile 17 motor park)": { lat: 4.1502, lon: 9.3001, axe: true },
    "nso boyz express buéa (mile 17 motor park)": { lat: 4.1504, lon: 9.3003, axe: true },
    "parklane travels buéa (mile 18 - buéa)": { lat: 4.1617, lon: 9.2982, axe: true },
    "gare routière & parc taxi de muea (muea motor park - buéa)": { lat: 4.1710, lon: 9.3035, axe: true },
        // --- AGENCES DE VOYAGES & POINTS D'EMBARQUEMENT SUPPLÉMENTAIRES (BLOC 10C - BUÉA) ---
    "oasis travels buéa (mile 17 motor park)": { lat: 4.1503, lon: 9.3002, axe: true },
    "favour express buéa (mile 17 - à côté de moghamo)": { lat: 4.1505, lon: 9.2999, axe: true },
    "golden express buéa (mile 17 motor park)": { lat: 4.1506, lon: 9.3004, axe: true },
    "gare routière & parc taxi de buea town (buea town motor park)": { lat: 4.1605, lon: 9.2345, axe: true },
        // --- QUARTIERS RÉSIDENTIELS & SECTEURS MAJEURS (BLOC 11A - BUÉA) ---
    "quartier molyko (molyko - buéa)": { lat: 4.1591, lon: 9.2805, axe: true },
    "quartier great soppo (great soppo - buéa)": { lat: 4.1517, lon: 9.2514, axe: true },
    "quartier buea town (centre historique - buéa)": { lat: 4.1568, lon: 9.2316, axe: true },
    "quartier bokwango (bokwango - buéa)": { lat: 4.1343, lon: 9.2212, axe: true },
    "quartier bolifamba / mile 16 (mile 16 - buéa)": { lat: 4.1480, lon: 9.3025, axe: true },
        // --- QUARTIERS RÉSIDENTIELS & SECTEURS MAJEURS (BLOC 11B - BUÉA) ---
    "quartier small soppo (small soppo - buéa)": { lat: 4.1469, lon: 9.2415, axe: true },
    "quartier bonduma (bonduma gate - buéa)": { lat: 4.1603, lon: 9.2687, axe: true },
    "quartier sandpit (sandpit road - buéa)": { lat: 4.1519, lon: 9.2637, axe: true },
    "quartier muea (muea - buéa)": { lat: 4.1704, lon: 9.3071, axe: true },
    "quartier bomaka (bomaka - buéa)": { lat: 4.1578, lon: 9.3164, axe: true },
        // --- QUARTIERS RÉSIDENTIELS & SECTEURS ADMINISTRATIFS (BLOC 11C - BUÉA) ---
    "quartier clerks quarters (buea town - buéa)": { lat: 4.1565, lon: 9.2345, axe: true },
    "quartier federal quarters (buea town - buéa)": { lat: 4.1578, lon: 9.2305, axe: true },
    "quartier gra (government residential area - buea town)": { lat: 4.1590, lon: 9.2325, axe: true },
    "quartier bokwai (bokwae - buéa)": { lat: 4.1702, lon: 9.2700, axe: true },
    "quartier bwitingi (bwitingi - buéa)": { lat: 4.1675, lon: 9.2880, axe: true },
        // --- QUARTIERS RÉSIDENTIELS, VILLAGES & SECTEURS PÉRIPHÉRIQUES (BLOC 11D - BUÉA) ---
    "quartier mile 17 (mile 17 - buéa)": { lat: 4.1524, lon: 9.3001, axe: true },
    "quartier mile 15 (lower buea - buéa)": { lat: 4.1425, lon: 9.3055, axe: true },
    "quartier mile 14 / dibanda (dibanda - buéa)": { lat: 4.1325, lon: 9.3105, axe: true },
    "quartier mile 18 / wonyamavio (wonyamavio - buéa)": { lat: 4.1620, lon: 9.2980, axe: true },
    "village & plantation de tole (tole tea estate - buéa)": { lat: 4.1149, lon: 9.2458, axe: false },
        // --- QUARTIERS RÉSIDENTIELS, VILLAGES & SECTEURS URBAINS (BLOC 11E - BUÉA) ---
    "quartier bokoko (bokoko - buéa)": { lat: 4.1543, lon: 9.2708, axe: true },
    "secteur wokoko (wokoko - molyko buéa)": { lat: 4.1584, lon: 9.2785, axe: true },
    "secteur malingo (malingo street - molyko buéa)": { lat: 4.1591, lon: 9.2929, axe: true },
    "quartier ndongo (ndongo - molyko buéa)": { lat: 4.1578, lon: 9.2775, axe: true },
    "secteur bongo square / campaign street (buea town)": { lat: 4.1562, lon: 9.2315, axe: true },
        // --- VILLAGES & SECTEURS PÉRIPHÉRIQUES RATTACHÉS (BLOC 11F - BUÉA) ---
    "village de bova (bova - buéa)": { lat: 4.1871, lon: 9.2632, axe: false },
    "village de bonakanda (bonakanda - buéa rural)": { lat: 4.2061, lon: 9.2738, axe: false },
    "village d'ewonda (ewonda - buéa)": { lat: 4.1769, lon: 9.2544, axe: false },
    "village de bokova (bokova - buéa)": { lat: 4.1952, lon: 9.2781, axe: false },
        // --- VILLAGES & QUARTIERS RATTACHÉS (BLOC 11G - BUÉA) ---
    "village de lysoka / lissoka (lysoka - buéa)": { lat: 4.2139, lon: 9.3030, axe: false },
    "village de likoko membea (likoko mimbia - buéa)": { lat: 4.1448, lon: 9.2275, axe: false },
    "quartier upper bokwango (upper bokwango - buéa)": { lat: 4.1349, lon: 9.2220, axe: false },
    "secteur buea station / strangers quarters (buea town)": { lat: 4.1552, lon: 9.2314, axe: true },
        // --- VILLAGES & QUARTIERS RATTACHÉS (BLOC 11H - BUÉA) ---
    "village de bonjongo (bonjongo - buéa)": { lat: 4.1112, lon: 9.2165, axe: false },
    "village de likombe (likombe - buéa)": { lat: 4.1285, lon: 9.2225, axe: false },
    "village de bwassa (bwassa - buéa)": { lat: 4.1195, lon: 9.2280, axe: false },
    "secteur lower farms (lower farms - buéa)": { lat: 4.1615, lon: 9.2580, axe: false },
        // --- HÔTELS, AUBERGES & RÉSIDENCES MAJEURS (BLOC 12A - BUÉA) ---
    "mountain hotel (federal quarter - buea town)": { lat: 4.1507, lon: 9.2291, axe: true },
    "parliamentarian flats hotel (upper gra - buea town)": { lat: 4.1526, lon: 9.2279, axe: true },
    "chariot hotel buea (mile 17 - buéa)": { lat: 4.1591, lon: 9.2970, axe: true },
    "wdc aparthotel (mile 16 bolifamba - buéa)": { lat: 4.1474, lon: 9.3029, axe: true },
        // --- HÔTELS, AUBERGES & RÉSIDENCES MAJEURS (BLOC 12B - BUÉA) ---
    "eta palace hotel (molyko - buéa)": { lat: 4.1529, lon: 9.2938, axe: true },
    "pinorich villa (bukwai road - buéa)": { lat: 4.1699, lon: 9.2761, axe: true },
    "capitol hotel residence (clerks quarters - buea town)": { lat: 4.1512, lon: 9.2424, axe: true },
    "hotel st claire (axe molyko - buea town)": { lat: 4.1535, lon: 9.2680, axe: true },
        // --- HÔTELS, AUBERGES & RÉSIDENCES SUPPLÉMENTAIRES (BLOC 12C - BUÉA) ---
    "buea mountain club (buea town - buéa)": { lat: 4.1545, lon: 9.2327, axe: true },
    "mandy guest house (buea town - buéa)": { lat: 4.1517, lon: 9.2295, axe: true },
    "oxford guest haus and restaurant (ub junction - molyko buéa)": { lat: 4.1545, lon: 9.2913, axe: true },
    "venetian villa (mile 16 bolifamba - buéa)": { lat: 4.1494, lon: 9.3048, axe: true },
        // --- HÔTELS, AUBERGES & RÉSIDENCES SUPPLÉMENTAIRES (BLOC 12D - BUÉA) ---
    "blue empire hotel (behind molyko stadium - buéa)": { lat: 4.1646, lon: 9.2796, axe: true },
    "prime 22 hotel (bokwango - buéa)": { lat: 4.1397, lon: 9.2282, axe: true },
    "apart hotel amelia (bokwai road - bunduma buéa)": { lat: 4.1610, lon: 9.2692, axe: true },
    "harvard lux guesthouse (auberge street - bonduma buéa)": { lat: 4.1605, lon: 9.2685, axe: true },
        // --- HÔTELS & RÉSIDENCES SUPPLÉMENTAIRES (BLOC 12E - BUÉA) ---
    "executive hotel (bakweri town road - buéa)": { lat: 4.1276, lon: 9.2600, axe: true },
    "pavilion hotel (great soppo - buéa)": { lat: 4.1598, lon: 9.2486, axe: true },
    "hotel mermoz (small soppo - buéa)": { lat: 4.1470, lon: 9.2407, axe: true },
    "longho lodge bonduma (mini coquette - bonduma buéa)": { lat: 4.1593, lon: 9.2647, axe: true },
        // --- HÔTELS, RÉSIDENCES & AUBERGES SUPPLÉMENTAIRES (BLOC 12F - BUÉA) ---
    "marvel hotel buea (mile 18 junction - buéa)": { lat: 4.1618, lon: 9.2984, axe: true },
    "akhard haus (untarred malingo street - molyko buéa)": { lat: 4.1595, lon: 9.2932, axe: true },
    "nafta hotel (molyko - buéa)": { lat: 4.1582, lon: 9.2868, axe: true },
    "alcona inn hotel (bokwango - buéa)": { lat: 4.1422, lon: 9.2285, axe: true },
        // --- HÔTELS, RÉSIDENCES & APART'HÔTELS SUPPLÉMENTAIRES (BLOC 12G - BUÉA) ---
    "skyline complex (mayor ekema street - buéa)": { lat: 4.1602, lon: 9.2755, axe: true },
    "tukaris hotel (mile 15 ewule quarter - buéa)": { lat: 4.1422, lon: 9.3050, axe: true },
    "lady l hotel (malingo street - molyko buéa)": { lat: 4.1545, lon: 9.2871, axe: true },
    "rovie estate apart hotel (rovie street behind police - molyko buéa)": { lat: 4.1575, lon: 9.2895, axe: true },
        // --- HÔTELS, RÉSIDENCES & MAISONS D'HÔTES SUPPLÉMENTAIRES (BLOC 12H - BUÉA) ---
    "deluxe mansion buea (bokwai - buéa)": { lat: 4.1635, lon: 9.2712, axe: true },
    "hotel l'empire (dibanda mile 14 - buéa)": { lat: 4.1332, lon: 9.3102, axe: true },
    "sky blue guest house (bonduma - buéa)": { lat: 4.1608, lon: 9.2682, axe: true },
    "silicon hotel (molyko - buéa)": { lat: 4.1572, lon: 9.2865, axe: true },
        // --- HÔTELS, AUBERGES & RÉSIDENCES SUPPLÉMENTAIRES (BLOC 12I - BUÉA) ---
    "hotel donzebe (mile 17 - molyko avenue buéa)": { lat: 4.1518, lon: 9.2988, axe: true },
    "hotel residence carlos (mount carmel street - muea buéa)": { lat: 4.1655, lon: 9.3075, axe: true },
    "miss bright hotel (miss bright street - bomaka mile 17)": { lat: 4.1535, lon: 9.3022, axe: true },
    "mokonyas guest house (bonalyonga - buea town)": { lat: 4.1585, lon: 9.2335, axe: true },
        // --- HÔTELS & RÉSIDENCES SUPPLÉMENTAIRES (BLOC 12J - CLÔTURE HÔTELS BUÉA) ---
    "lk hotel buea (great soppo - buéa)": { lat: 4.1535, lon: 9.2535, axe: true },
    "yanze hotel (central market road - buea town)": { lat: 4.1605, lon: 9.2348, axe: true },
    "peckers mountain climbers hotel (behind bicec - buea town)": { lat: 4.1554, lon: 9.2318, axe: true },
    "buea lodge (great soppo - buéa)": { lat: 4.1525, lon: 9.2530, axe: true },
        // --- STATIONS-SERVICE & DÉPÔTS DE GAZ (BLOC 13A - BUÉA) ---
    "station totalenergies molyko (ub junction - buéa)": { lat: 4.1521, lon: 9.2942, axe: true },
    "station tradex bokoko / checkpoint (molyko road - buéa)": { lat: 4.1590, lon: 9.2758, axe: true },
    "station totalenergies buea town (buea town - buéa)": { lat: 4.1555, lon: 9.2325, axe: true },
    "station bocom mile 17 (mile 17 roundabout - buéa)": { lat: 4.1508, lon: 9.3002, axe: true },
        // --- STATIONS-SERVICE SUPPLÉMENTAIRES (BLOC 13B - BUÉA) ---
    "station ola energy great soppo (great soppo - buéa)": { lat: 4.1522, lon: 9.2520, axe: true },
    "station totalenergies mile 17 (mile 17 - buéa)": { lat: 4.1512, lon: 9.3005, axe: true },
    "station tradex mile 17 / bolifamba (axe mile 16 - mile 17 buéa)": { lat: 4.1490, lon: 9.3018, axe: true },
    "station neptune oil / mrs molyko (molyko - buéa)": { lat: 4.1565, lon: 9.2875, axe: true },
        // --- STATIONS-SERVICE & POINTS DE RAVITAILLEMENT EN GAZ (BLOC 13C - BUÉA) ---
    "station bocom muea (route nationale 3 - muea buéa)": { lat: 4.1692, lon: 9.3019, axe: true },
    "station ola energy muea (route nationale 3 - muea buéa)": { lat: 4.1705, lon: 9.3030, axe: true },
    "point de distribution gaz molyko stadium (molyko - buéa)": { lat: 4.1635, lon: 9.2810, axe: true },
    "dépôt gaz camgaz / sctm molyko (molyko - buéa)": { lat: 4.1558, lon: 9.2895, axe: true },
        // --- STATIONS-SERVICE & DÉPÔTS DE GAZ PÉRIPHÉRIQUES (BLOC 13D - CLÔTURE STATIONS BUÉA) ---
    "station totalenergies muea (route nationale 3 - muea buéa)": { lat: 4.1698, lon: 9.3024, axe: true },
    "station bocom mile 16 bolifamba (mile 16 - buéa)": { lat: 4.1483, lon: 9.3022, axe: true },
    "station tradex buea town (buea town - buéa)": { lat: 4.1562, lon: 9.2330, axe: true },
    "dépôt gaz sctm / camgaz mile 17 (mile 17 - buéa)": { lat: 4.1510, lon: 9.2998, axe: true },
        // --- STADES, COMPLEXES SPORTIFS & MONUMENTS HISTORIQUES (BLOC 14A - BUÉA) ---
    "molyko omnisport stadium (stade omnisport de molyko - buéa)": { lat: 4.1613, lon: 9.2793, axe: true },
    "bismarck fountain (fontaine bismarck - buea town)": { lat: 4.1565, lon: 9.2312, axe: true },
    "prime minister's lodge / schloss puttkamer (buea town)": { lat: 4.1585, lon: 9.2285, axe: true },
    "german burial ground / cimetière colonial historique (buea town)": { lat: 4.1560, lon: 9.2305, axe: true },
        // --- STADES, COMPLEXES SPORTIFS, SITES TOURISTIQUES & CULTURELS (BLOC 14B - BUÉA) ---
    "alliance franco-camerounaise de buéa (buea town / soppo)": { lat: 4.1539, lon: 9.2443, axe: true },
    "complexe sportif de l'université de buéa (molyko - buéa)": { lat: 4.1490, lon: 9.2885, axe: true },
    "parc national du mont cameroun (siège & bureau écotourisme - buéa)": { lat: 4.1580, lon: 9.2280, axe: true },
    "parcours de golf de buéa (buea mountain golf course - buea town)": { lat: 4.1518, lon: 9.2265, axe: false },
        // --- SITES TOURISTIQUES, CULTURELS, MONUMENTS & STADES SUPPLÉMENTAIRES (BLOC 14C - BUÉA) ---
    "monument de la réunification de buéa (reunification monument - buea town)": { lat: 4.1578, lon: 9.2295, axe: true },
    "buea town stadium (stade municipal de buea town)": { lat: 4.1614, lon: 9.2366, axe: true },
    "village artisanal régional du sud-ouest (buea town - buéa)": { lat: 4.1560, lon: 9.2345, axe: true },
    "départ course de l'espoir du mont cameroun (stade molyko - buéa)": { lat: 4.1613, lon: 9.2793, axe: true },
    // --- SITES TOURISTIQUES, CULTURELS & LOISIRS SUPPLÉMENTAIRES (BLOC 14D - BUÉA) ---
    "amphi 750 (amphithéâtre & espace culturel ub - molyko buéa)": { lat: 4.1485, lon: 9.2882, axe: true },
    "archives nationales du cameroun (annexe de buéa - buea town)": { lat: 4.1566, lon: 9.2332, axe: true },
    "palais du chef supérieur des bakweri (paramount chief palace - buea town)": { lat: 4.1588, lon: 9.2310, axe: true },
    "buea independent square / place des fêtes de buéa (bongo square)": { lat: 4.1563, lon: 9.2318, axe: true },
        // --- SITES TOURISTIQUES, RÉCRÉATIFS & LOISIRS (BLOC 14E - CLÔTURE THÈME 14 BUÉA) ---
    "mount cameroon trekking base / upper farms trailhead (buea town)": { lat: 4.1637, lon: 9.2385, axe: true },
    "tole tea estate & plantation viewpoint (tole - buéa)": { lat: 4.1241, lon: 9.2364, axe: false },
    "las vegas vip lounge & nightclub (complexe njeiforbi - molyko buéa)": { lat: 4.1560, lon: 9.2632, axe: true },
    "burj khalifa lounge & restaurant (molyko - buéa)": { lat: 4.1578, lon: 9.2860, axe: true },
        // --- LIEUX DE CULTE MAJEURS DE BUÉA (BLOC 15A - BUÉA) ---
    "cathédrale regina pacis (small soppo - buéa)": { lat: 4.1475, lon: 9.2422, axe: true },
    "presbyterian church buea town (pcc buea town - buéa)": { lat: 4.1610, lon: 9.2337, axe: true },
    "full gospel mission molyko assembly (sosoliso - molyko buéa)": { lat: 4.1569, lon: 9.2849, axe: true },
    "buea central mosque (grande mosquée de buea town)": { lat: 4.1623, lon: 9.2389, axe: true },
        // --- LIEUX DE CULTE MAJEURS DE BUÉA (BLOC 15B - BUÉA) ---
    "co-cathédrale de la divine miséricorde (divine mercy co-cathedral - molyko)": { lat: 4.1566, lon: 9.2845, axe: true },
    "presbyterian church molyko (pcc molyko - buéa)": { lat: 4.1563, lon: 9.2867, axe: true },
    "presbyterian church great soppo (pcc great soppo - buéa)": { lat: 4.1549, lon: 9.2496, axe: true },
    "eec paroisse de buéa (église évangélique du cameroun - soppo)": { lat: 4.1538, lon: 9.2451, axe: true },
        // --- LIEUX DE CULTE DE BUÉA (BLOC 15C - BUÉA) ---
    "st. charles lwanga catholic parish (wokoko - molyko buéa)": { lat: 4.1588, lon: 9.2788, axe: true },
    "presbyterian church bomaka (pcc bomaka - buéa)": { lat: 4.1508, lon: 9.3025, axe: true },
    "ebenezer baptist church great soppo (great soppo - buéa)": { lat: 4.1520, lon: 9.2512, axe: true },
    "synod office - presbyterian church in cameroon (siège pcc - buea town)": { lat: 4.1560, lon: 9.2330, axe: true },
        // --- LIEUX DE CULTE DE BUÉA (BLOC 15D - CLÔTURE THÈME 15 BUÉA) ---
    "st. anthony of padua catholic parish (buea town - buéa)": { lat: 4.1602, lon: 9.2338, axe: true },
    "st. jude thaddeus catholic parish (dibanda mile 14 - buéa)": { lat: 4.1335, lon: 9.3100, axe: true },
    "the apostolic church cameroon (great soppo - buéa)": { lat: 4.1549, lon: 9.2596, axe: true },
    "mosquée de molyko (secteur universitaire - molyko buéa)": { lat: 4.1585, lon: 9.2830, axe: true },
        // --- CARREFOURS MAJEURS, ROND-POINTS & POINTS DE REPÈRE POPULAIRES (BLOC 16A - BUÉA) ---
    "ub junction (carrefour université de buéa - molyko)": { lat: 4.1538, lon: 9.2916, axe: true },
    "mile 17 roundabout (rond-point mile 17 - buéa)": { lat: 4.1508, lon: 9.3002, axe: true },
    "checkpoint junction (carrefour check point - molyko buéa)": { lat: 4.1589, lon: 9.2809, axe: true },
    "clerks quarters junction (carrefour clerks quarters - buea town)": { lat: 4.1567, lon: 9.2342, axe: true },
        // --- CARREFOURS MAJEURS, ROND-POINTS & POINTS DE REPÈRE (BLOCS 16B, 16C & 16D - BUÉA) ---
    "bonduma gate junction (carrefour bonduma gate - buéa)": { lat: 4.1628, lon: 9.2663, axe: true },
    "great soppo junction (carrefour great soppo - buéa)": { lat: 4.1517, lon: 9.2514, axe: true },
    "mile 16 bolifamba junction (carrefour mile 16 - buéa)": { lat: 4.1480, lon: 9.3025, axe: true },
    "muea roundabout / junction (carrefour de muea - buéa)": { lat: 4.1708, lon: 9.3033, axe: true },
    "bongo square / buea town roundabout (buea town)": { lat: 4.1532, lon: 9.2423, axe: true },
    "gce board junction (carrefour gce board - bokoko buéa)": { lat: 4.1600, lon: 9.2755, axe: true },
    "malingo junction (carrefour malingo street - molyko buéa)": { lat: 4.1558, lon: 9.2892, axe: true },
    "sandpit junction (carrefour sandpit road - buéa)": { lat: 4.1520, lon: 9.2635, axe: true },
    "mile 18 junction (carrefour mile 18 / wonyamavio - buéa)": { lat: 4.1618, lon: 9.2983, axe: true },
    "sosoliso junction (carrefour sosoliso - molyko buéa)": { lat: 4.1578, lon: 9.2845, axe: true },
    "mayor street junction (carrefour mayor street - buea town)": { lat: 4.1570, lon: 9.2345, axe: true },
    "biaka junction (carrefour biaka - bokoko buéa)": { lat: 4.1569, lon: 9.2740, axe: true },
    // --- CARREFOURS SECONDAIRES, AXES MAJEURS & ENTRÉES/SORTIES (BLOCS 16E & 16F - BUÉA) ---
    "mile 14 / dibanda junction (entrée sud buéa - n3 mutengene)": { lat: 4.1325, lon: 9.3105, axe: true },
    "mile 15 junction (carrefour mile 15 - n3 buéa)": { lat: 4.1425, lon: 9.3055, axe: true },
    "bomaka junction (carrefour bomaka / fhs road - buéa)": { lat: 4.1552, lon: 9.3035, axe: true },
    "wokoko junction (carrefour wokoko / cuib - molyko buéa)": { lat: 4.1584, lon: 9.2795, axe: true },
    "bokwai junction (carrefour bokwai - bonduma buéa)": { lat: 4.1650, lon: 9.2690, axe: true },
    "small soppo junction (carrefour small soppo - buéa)": { lat: 4.1472, lon: 9.2420, axe: true },
    "bokwango junction (carrefour bokwango / route de sasse - buéa)": { lat: 4.1380, lon: 9.2275, axe: true },
    "buea town market junction (carrefour marché de buea town)": { lat: 4.1611, lon: 9.2342, axe: true },
    "tole junction (carrefour plantation de thé de tole - buéa)": { lat: 4.1240, lon: 9.2410, axe: true },
    "sortie nord de buéa (axe muea / ekona - n3 vers kumba)": { lat: 4.1850, lon: 9.3065, axe: true },
        // --- CARREFOURS SECONDAIRES & AXES DE LIAISON (BLOC 16G - CLÔTURE CARREFOURS BUÉA) ---
    "bonakanda junction (carrefour route de bonakanda / bova - muea buéa)": { lat: 4.1725, lon: 9.2985, axe: true },
    "bwitingi junction (carrefour bwitingi - molyko nord buéa)": { lat: 4.1635, lon: 9.2865, axe: true },
    "sasse junction (carrefour collège saint-joseph de sasse - buéa)": { lat: 4.1155, lon: 9.2360, axe: true },
    "bakweri town junction (carrefour bakweri town - buea town)": { lat: 4.1515, lon: 9.2395, axe: true },
    "regional hospital junction (carrefour hôpital régional - long street buéa)": { lat: 4.1490, lon: 9.2375, axe: true },
    "campaign street junction (carrefour campaign street / mount mary - buea town)": { lat: 4.1568, lon: 9.2385, axe: true },
        // --- SUPERMARCHÉS, BOULANGERIES & PÂTISSERIES MAJEURES (BLOC 17A - BUÉA) ---
    "njeiforbi supermarket & bakery molyko (molyko - buéa)": { lat: 4.1549, lon: 9.2906, axe: true },
    "njeiforbi supermarket great soppo (great soppo - buéa)": { lat: 4.1543, lon: 9.2520, axe: true },
    "njeiforbi bakery buea town (buea town - buéa)": { lat: 4.1526, lon: 9.2418, axe: true },
    "passion bakery molyko (derrière express exchange - molyko buéa)": { lat: 4.1573, lon: 9.2882, axe: true },
    "boulangerie de molyko (molyko - buéa)": { lat: 4.1586, lon: 9.2822, axe: true },
        // --- SUPERMARCHÉS, BOULANGERIES & ESPACES COMMERCIAUX (BLOC 17B - BUÉA) ---
    "kamal shops buea (clerks quarters - buea town)": { lat: 4.1544, lon: 9.2417, axe: true },
    "heartland supermarket buea (molyko - buéa)": { lat: 4.1575, lon: 9.2865, axe: true },
    "sr enterprise supermarket (bakweri town road / sandpit - buéa)": { lat: 4.1518, lon: 9.2450, axe: true },
    "omega shopping & limas kloset complex (molyko - buéa)": { lat: 4.1582, lon: 9.2852, axe: true },
    "the w cinema & espace commercial buea shopping mall (mile 16 - buéa)": { lat: 4.1538, lon: 9.2715, axe: true },
        // --- SUPERMARCHÉS, BOULANGERIES & ESPACES COMMERCIAUX (BLOC 17C - CLÔTURE THÈME 17 BUÉA) ---
    "complexe y - boulangerie & pâtisserie (bongo square face eneo - buea town)": { lat: 4.1531, lon: 9.2424, axe: true },
    "njeiforbi supermarket mile 17 (mile 17 - buéa)": { lat: 4.1510, lon: 9.3000, axe: true },
    "njeiforbi supermarket las vegas complex (molyko - buéa)": { lat: 4.1560, lon: 9.2632, axe: true },
    "chinese supermarket muea (tarred street - muea market buéa)": { lat: 4.1710, lon: 9.3032, axe: true },
    "beno's bakery (street 7 - great soppo buéa)": { lat: 4.1611, lon: 9.2469, axe: true },
        // --- SUPERMARCHÉS, BOULANGERIES & ESPACES COMMERCIAUX (BLOC 17D - CLÔTURE FINALE THÈME 17 BUÉA) ---
    "d-mart cameroon (bakweri town road - buéa)": { lat: 4.1511, lon: 9.2575, axe: true },
    "emjay supermarket (mile 17 - buéa)": { lat: 4.1520, lon: 9.2980, axe: true },
    "tng supermarket & bakery (mile 16 bolifamba - buéa)": { lat: 4.1482, lon: 9.3022, axe: true },
    "sis2cakery bakery & grocery (bokwai antenna - buéa)": { lat: 4.1705, lon: 9.2702, axe: false },
    "the hive buea (hub commercial & lifestyle - molyko buéa)": { lat: 4.1565, lon: 9.2860, axe: true },
        // --- RESTAURANTS, FAST-FOODS & ESPACES GASTRONOMIQUES (BLOC 18A - BUÉA) ---
    "njeiforbi chick'n burger (paramount street - molyko buéa)": { lat: 4.1572, lon: 9.2855, axe: true },
    "kmc originally buea (malingo junction - molyko buéa)": { lat: 4.1558, lon: 9.2892, axe: true },
    "kmc clerks quarters (opposite slaughterhouse - buea town)": { lat: 4.1575, lon: 9.2355, axe: true },
    "dolly fast food (marklyn building - malingo street molyko)": { lat: 4.1575, lon: 9.2905, axe: true },
    "iya buea restaurant & grill (molyko - buéa)": { lat: 4.1570, lon: 9.2860, axe: true },
        // --- RESTAURANTS, FAST-FOODS & ESPACES GASTRONOMIQUES POPULAIRES (BLOC 18B - BUÉA) ---
    "myway restaurant buea (la cave building - ub junction molyko)": { lat: 4.1542, lon: 9.2914, axe: true },
    "beirut lebanese restaurant (malingo junction - molyko buéa)": { lat: 4.1556, lon: 9.2895, axe: true },
    "network restaurant & lounge (face nfc bank - molyko buéa)": { lat: 4.1578, lon: 9.2850, axe: true },
    "skyline restaurant, bar & lounge (mayor ekema street - buéa)": { lat: 4.1602, lon: 9.2755, axe: true },
    "sparkland restaurant (molyko - buéa)": { lat: 4.1575, lon: 9.2862, axe: true },
    "kerns restaurant (opposite treasury junction - clerks quarters buea town)": { lat: 4.1522, lon: 9.2380, axe: true },
        // --- RESTAURANTS, FAST-FOODS, CAFÉS & LOUNGES POPULAIRES (BLOC 18C - BUÉA) ---
    "la cena restaurant & lounge (molyko - buéa)": { lat: 4.1527, lon: 9.2932, axe: true },
    "k. munching restaurant (dirty south - molyko buéa)": { lat: 4.1582, lon: 9.2888, axe: true },
    "slow boyz hq - hotgrill, restaurant & bar (ub junction - molyko buéa)": { lat: 4.1544, lon: 9.2912, axe: true },
    "blue empire rooftop restaurant (behind molyko stadium - buéa)": { lat: 4.1646, lon: 9.2796, axe: true },
    "ace restaurant & chill by sankofa (opposite el palacio - molyko buéa)": { lat: 4.1575, lon: 9.2852, axe: true },
    "darlie fashion café & bar (molyko - buéa)": { lat: 4.1568, lon: 9.2858, axe: true },
        // --- RESTAURANTS, FAST-FOODS & LOUNGES POPULAIRES (BLOC 18D - BUÉA) ---
    "jam rock buea (st theresa primary school rd - molyko buéa)": { lat: 4.1538, lon: 9.2922, axe: true },
    "el palacio vip lounge & restaurant (beside orange head office - molyko)": { lat: 4.1536, lon: 9.2913, axe: true },
    "wdc restaurant & lounge (mile 16 bolifamba - buéa)": { lat: 4.1474, lon: 9.3029, axe: true },
    "oxford restaurant (ub junction - molyko buéa)": { lat: 4.1545, lon: 9.2913, axe: true },
    "tips rooftop (ecobank building - molyko buéa)": { lat: 4.1557, lon: 9.2896, axe: true },
    "blackrose nightclub & restaurant (former linas building - molyko)": { lat: 4.1558, lon: 9.2892, axe: true },
        // --- RESTAURANTS, FAST-FOODS, CAFÉS & LOUNGES POPULAIRES (BLOC 18E - BUÉA) ---
    "la cave lounge (opposite ub junction - molyko buéa)": { lat: 4.1542, lon: 9.2914, axe: true },
    "ebony snack bar & grill (molyko - buéa)": { lat: 4.1569, lon: 9.2869, axe: true },
    "europa chill restaurant & lounge (aya avenue / ub junction - molyko)": { lat: 4.1546, lon: 9.2918, axe: true },
    "mountain hotel restaurant (federal quarter - buea town)": { lat: 4.1507, lon: 9.2291, axe: true },
    "chariot hotel restaurant (mile 17 - buéa)": { lat: 4.1591, lon: 9.2970, axe: true },
    "ham's lounge (molyko - buéa)": { lat: 4.1572, lon: 9.2865, axe: true },
        // --- RESTAURANTS, FAST-FOODS, CAFÉS & LOUNGES POPULAIRES (BLOC 18F - CLÔTURE THÈME 18 BUÉA) ---
    "tfc juice bar - tastie fried chicken (ub junction - molyko buéa)": { lat: 4.1548, lon: 9.2910, axe: true },
    "oic restaurant (great soppo - buéa)": { lat: 4.1551, lon: 9.2567, axe: true },
    "wangis fast-food & pizza (opposite orange - ub junction molyko)": { lat: 4.1536, lon: 9.2911, axe: true },
    "swash lounge & burgers (ebony hotel - molyko buéa)": { lat: 4.1569, lon: 9.2869, axe: true },
    "alcazar lounge & snack bar (ub junction - molyko buéa)": { lat: 4.1540, lon: 9.2915, axe: true },
    "spotlight liquor & grill (molyko - buéa)": { lat: 4.1577, lon: 9.2908, axe: true },
        // --- COMMISSARIATS, BRIGADES DE GENDARMERIE, PRISON & SÉCURITÉ (BLOC 19A - BUÉA) ---
    "prison centrale de buéa (buea central prison - buea town)": { lat: 4.1562, lon: 9.2378, axe: true },
    "légion de gendarmerie du sud-ouest (buea town)": { lat: 4.1538, lon: 9.2388, axe: true },
    "commissariat du 1er arrondissement de buéa (buea town)": { lat: 4.1662, lon: 9.2431, axe: true },
    "brigade de gendarmerie de buéa (axe buea town / soppo)": { lat: 4.1542, lon: 9.2472, axe: true },
    "poste de police nord de buea town (buea town)": { lat: 4.1673, lon: 9.2438, axe: true },
    "commissariat spécial de buéa (secteur administratif - buea town)": { lat: 4.1572, lon: 9.2315, axe: true },
    "commissariat de sécurité publique de molyko (rovie street - molyko)": { lat: 4.1575, lon: 9.2892, axe: true },
    "brigade de gendarmerie de muea (route nationale 3 - muea)": { lat: 4.1705, lon: 9.3038, axe: true },
        // --- SÉCURITÉ, FORCES ARMÉES, SAPEURS-POMPIERS & UNITÉS SPÉCIALES (BLOC 19B - CLÔTURE THÈME 19 BUÉA) ---
    "camp militaire de small soppo / 21e bataillon (long street - buéa)": { lat: 4.1475, lon: 9.2395, axe: true },
    "délégation régionale de la sûreté nationale du sud-ouest (drsn - buea town)": { lat: 4.1568, lon: 9.2312, axe: true },
    "groupement mobile d'intervention du sud-ouest (gmi - buea town)": { lat: 4.1558, lon: 9.2320, axe: true },
    "division régionale de la police judiciaire du sud-ouest (drpj - buea town)": { lat: 4.1565, lon: 9.2318, axe: true },
    "caserne des sapeurs-pompiers de buéa (compagnie d'incendie - buéa)": { lat: 4.1505, lon: 9.2405, axe: true },
    "commissariat du 2e arrondissement de buéa (molyko / soppo - buéa)": { lat: 4.1560, lon: 9.2760, axe: true },
    // --- COMPLÉMENT SÉCURITÉ (BLOC 19C - BUÉA) ---
    "compagnie de gendarmerie de buéa (carrefour long street - buéa)": { lat: 4.1495, lon: 9.2378, axe: true },
    "commissariat de sécurité publique de muea (muea - buéa)": { lat: 4.1708, lon: 9.3042, axe: true },
    "poste de police de mile 16 bolifamba (route nationale 3 - mile 16)": { lat: 4.1482, lon: 9.3025, axe: true },

    // --- ZONES INDUSTRIELLES, USINES, PLANTATIONS & DÉPÔTS MAJEURS (BLOC 20A - BUÉA) ---
    "usine à thé de tole (cameroon tea estates - cte tole buéa)": { lat: 4.1217, lon: 9.2450, axe: false },
    "plantations cdc (cameroon development corporation - dibanda / mile 14)": { lat: 4.1280, lon: 9.3130, axe: true },
    "dépôt & entrepôt sabc (brasseries du cameroun - mile 17 buéa)": { lat: 4.1515, lon: 9.2995, axe: true },
    "dépôt & entrepôt guinness cameroun / ucb (mile 17 - buéa)": { lat: 4.1520, lon: 9.3005, axe: true },
    "zone logistique & dépôts de matériaux de construction (mile 17 / bomaka)": { lat: 4.1540, lon: 9.3020, axe: true },
        // --- ENTREPRISES MAJEURES, MÉDIAS, TECH HUBS SILICON MOUNTAIN & SERVICES TECHNIQUES (BLOC 20B - BUÉA) ---
    "crtv south-west regional station (station régionale crtv - buéa)": { lat: 4.1439, lon: 9.2289, axe: true },
    "gce board headquarters (cameroon gce board - bokoko buéa)": { lat: 4.1600, lon: 9.2755, axe: true },
    "soweda headquarters (south-west development authority - buéa)": { lat: 4.1555, lon: 9.2410, axe: true },
    "activspaces buea (silicon mountain tech hub - great soppo buéa)": { lat: 4.1528, lon: 9.2525, axe: true },
    "mountain hub buea (silicon mountain hub - molyko buéa)": { lat: 4.1575, lon: 9.2880, axe: true },
    "station de traitement d'eau camwater / cde (water works - buea town)": { lat: 4.1568, lon: 9.2355, axe: true },
    "fakoship - fako transport & shipping co ltd (fakoship plaza - buea town)": { lat: 4.1558, lon: 9.2335, axe: true },
    "enstp annexe de buéa (école des travaux publics - buea town)": { lat: 4.1540, lon: 9.2368, axe: true },
        // --- ORGANISMES TECHNIQUES, CENTRES DE RECHERCHE, MÉDIAS & INFRASTRUCTURES (BLOC 20C - BUÉA) ---
    "base technique hysacam de buéa (lower farms - buea town)": { lat: 4.1458, lon: 9.2369, axe: true },
    "irad - centre de recherche agricole d'ekona (axe muea nord - buéa)": { lat: 4.1985, lon: 9.3180, axe: true },
    "crtv mount cameroon fm 98.6 (station radio - buea town)": { lat: 4.1439, lon: 9.2289, axe: true },
    "cbs radio buea 95.3 mhz (pcc synod office - buea town)": { lat: 4.1560, lon: 9.2330, axe: true },
    "chariot fm & tv lab (université de buéa - molyko)": { lat: 4.1505, lon: 9.2890, axe: true },
    "divine mercy radio & tv service (small soppo - buéa)": { lat: 4.1475, lon: 9.2422, axe: true },
    "hitv buea (chaîne tv - molyko buéa)": { lat: 4.1570, lon: 9.2865, axe: true },
    "dream fm buea (station radio - molyko buéa)": { lat: 4.1565, lon: 9.2855, axe: true },
    "abattoir municipal de buéa (clerks quarters slaughterhouse - buea town)": { lat: 4.1576, lon: 9.2356, axe: true },
    "assemblée régionale du sud-ouest (south-west regional assembly - buea town)": { lat: 4.1537, lon: 9.2336, axe: true },
        // --- ORGANISMES ÉLECTORAUX, HUMANITAIRES, DÉLÉGATIONS & INFRASTRUCTURES (BLOC 20D - BUÉA) ---
    "délégation régionale elecam du sud-ouest (buea town)": { lat: 4.1558, lon: 9.2331, axe: true },
    "délégation régionale mindcaf sud-ouest (domaines & cadastre - buea town)": { lat: 4.1538, lon: 9.2337, axe: true },
    "délégation régionale de la communication (mincom sud-ouest - buea town)": { lat: 4.1519, lon: 9.2364, axe: true },
    "station de captage d'eau camwater / upper farms (buea town)": { lat: 4.1618, lon: 9.2348, axe: true },
    "croix-rouge camerounaise - comité départemental du fako (buea town)": { lat: 4.1545, lon: 9.2355, axe: true },
    "sous-bureau terrain onu / hcr / ocha / pam (un field office - buea town)": { lat: 4.1515, lon: 9.2285, axe: true },
    "délégation régionale du commerce (mincommerce sud-ouest - buea town)": { lat: 4.1548, lon: 9.2358, axe: true },
    "préfecture du département du fako (sdo fako - buea town)": { lat: 4.1575, lon: 9.2315, axe: true },
    // --- CIMETIÈRES, DÉCHARGES & ENTRÉES/SORTIES INTERURBAINES (BLOC 21 FINAL - CLÔTURE BUÉA) ---
    "décharge municipale de mussaka (mussaka landfill - buéa)": { lat: 4.1415, lon: 9.3150, axe: false },
    "cimetière municipal de buéa (great soppo / buea town)": { lat: 4.1558, lon: 9.2435, axe: true },
    "cimetière de muea (muea - buéa)": { lat: 4.1720, lon: 9.3055, axe: false },
    "entrée / sortie sud de buéa (mile 14 dibanda - n3 vers mutengene / limbe / douala)": { lat: 4.1290, lon: 9.3135, axe: true },
    "entrée / sortie nord de buéa (muea / ekona - n3 vers muyuka / kumba)": { lat: 4.1880, lon: 9.3080, axe: true },
    "sortie nord-ouest de buéa (axe bonakanda / lysoka - mont cameroun)": { lat: 4.2120, lon: 9.2880, axe: false },
    "sortie sud-ouest de buéa (axe sasse / bonjongo - vers côte ouest)": { lat: 4.1085, lon: 9.2140, axe: false },
    "entrée / sortie est de buéa (axe bomaka / mussaka - plantations cdc)": { lat: 4.1520, lon: 9.3195, axe: false },
        // --- ÉCOLES PRIMAIRES, INSTITUTS SPÉCIALISÉS, MONT CAMEROUN, HÔPITAL ANNEXE & COURS D'EAU (BLOC 22A - BUÉA) ---
    "sommet du mont cameroun / fako peak (4040m - mount cameroon summit)": { lat: 4.2167, lon: 9.1725, axe: false },
    "petit mont cameroun / etinde peak (1713m - little mount cameroon)": { lat: 4.0736, lon: 9.1166, axe: false },
    "fomic polytechnic university institute (great soppo / molyko - buéa)": { lat: 4.1548, lon: 9.2606, axe: true },
    "government primary school molyko (gps molyko - buéa)": { lat: 4.1577, lon: 9.2938, axe: true },
    "government primary school great soppo (gps great soppo - buéa)": { lat: 4.1569, lon: 9.2501, axe: true },
    "district hospital buea annex (buea town)": { lat: 4.1485, lon: 9.2371, axe: true },
    "rivière ndongo - pont & cours d'eau de molyko (ndongo stream - buéa)": { lat: 4.1580, lon: 9.2820, axe: true },
    "avenue principale molyko - buea town (route d61 / axe central de buéa)": { lat: 4.1545, lon: 9.2650, axe: true },
        // --- MARCHÉS COMPLÉMENTAIRES, ÉCOLE BILINGUE, REFUGES MONT CAMEROUN & ROUTE NATIONALE 3 (BLOC 22B - BUÉA) ---
    "buea central market (marché central bokwai / molyko nord - buéa)": { lat: 4.1656, lon: 9.2797, axe: true },
    "buea town market nord (market road - buea town)": { lat: 4.1633, lon: 9.2384, axe: true },
    "marché de bolifamba / mile 16 (mile 16 market - buéa)": { lat: 4.1482, lon: 9.3028, axe: true },
    "marché de bokwango (bokwango market - buéa)": { lat: 4.1348, lon: 9.2218, axe: true },
    "marché de bonduma (bonduma market - buéa)": { lat: 4.1605, lon: 9.2685, axe: true },
    "blessing bilingual international nursery and primary school (bokwai - buéa)": { lat: 4.1655, lon: 9.2835, axe: true },
    "refuge hut 1 - mount cameroon guinness trail (1875m - buéa)": { lat: 4.1785, lon: 9.2180, axe: false },
    "refuge hut 2 - mount cameroon (2850m - buéa)": { lat: 4.1945, lon: 9.1965, axe: false },
    "mann's spring eco-lodge & source naturelle (2300m - mont cameroun buéa)": { lat: 4.1520, lon: 9.1680, axe: false },
    "boulevard & route nationale 3 (axe interurbain dibanda - mile 17 - muea buéa)": { lat: 4.1520, lon: 9.3005, axe: true },
       // --- ÉCOLES PRIMAIRES & MATERNELLES (BLOC 22C-1 - BUÉA) ---
    "st. theresa bilingual nursery & primary school (molyko - buéa)": { lat: 4.1538, lon: 9.2922, axe: true },
    "government primary school buea town (gps buea town)": { lat: 4.1605, lon: 9.2348, axe: true },
    "nursery and primary school bokwai (bokwai - buéa)": { lat: 4.1622, lon: 9.2797, axe: true },
    "primary school buea town annex (buea town)": { lat: 4.1486, lon: 9.2372, axe: true },
    "st. therese bilingual nursery & primary school (great soppo - buéa)": { lat: 4.1540, lon: 9.2865, axe: true },
        // --- COURS D'EAU SECONDAIRES & GRANDES ARTÈRES (BLOC 22C-2 - BUÉA) ---
    "rivière & cours d'eau de muea / bomaka (stream buea)": { lat: 4.1650, lon: 9.3050, axe: true },
    "rivière wonganga / cours d'eau de small soppo & tole (buéa)": { lat: 4.1420, lon: 9.2390, axe: true },
    "mayor street (avenue de la mairie - buea town)": { lat: 4.1570, lon: 9.2344, axe: true },
    "tea road / long street (axe small soppo - hôpital régional - buea town)": { lat: 4.1490, lon: 9.2375, axe: true },
    "malingo street & sandpit road (artères transversales - molyko & sandpit)": { lat: 4.1575, lon: 9.2895, axe: true },
    // --- ÉCOLES PRIMAIRES CONFESSIONNELLES, PUBLIQUES & PRIVÉES (BLOC 22D - CLÔTURE BUÉA) ---
    "presbyterian nursery & primary school great soppo (pnps great soppo - buéa)": { lat: 4.1548, lon: 9.2498, axe: true },
    "cbc nursery & primary school great soppo (ebenezer baptist - buéa)": { lat: 4.1520, lon: 9.2512, axe: true },
    "government bilingual nursery & primary school muea (gbnp muea - buéa)": { lat: 4.1705, lon: 9.3045, axe: true },
    "government primary school street 7 buea (street 7 - great soppo buéa)": { lat: 4.1605, lon: 9.2470, axe: true },
    "st. rita nursery and primary inclusive school buea (molyko - buéa)": { lat: 4.1575, lon: 9.2860, axe: true },
    // --- COMPLÉMENTS CLINIQUES RÉPUTÉES, PARCS & LIEUX TOURISTIQUES (BLOC 24A - BUÉA) ---
    "st. veronica medical centre (molyko - buéa)": { lat: 4.1572, lon: 9.2862, axe: true },
    "presbyterian health centre buea town (synod office - buea town)": { lat: 4.1560, lon: 9.2330, axe: true },
    "buea town green & public park (buea town)": { lat: 4.1558, lon: 9.2315, axe: true },
    "buea botanical garden / arboretum (upper gra - buea town)": { lat: 4.1575, lon: 9.2290, axe: false },
    "great soppo waterfall (quarter 15 - great soppo buéa)": { lat: 4.1611, lon: 9.2469, axe: false },
    // --- COMPLÉMENTS MARCHÉS, BANQUES & MICROFINANCES (BLOC 24B - BUÉA) ---
    "mile 17 market (marché de mile 17 - buéa)": { lat: 4.1508, lon: 9.3005, axe: true },
    "small soppo / sandpit market (marché de proximité - buéa)": { lat: 4.1495, lon: 9.2520, axe: true },
    "first trust savings & loans (great soppo - buéa)": { lat: 4.1528, lon: 9.2525, axe: true },
    "unics plc microfinance (molyko - buéa)": { lat: 4.1575, lon: 9.2875, axe: true },
    "buea p&t cooperative credit union (bptccul - buea town)": { lat: 4.1555, lon: 9.2338, axe: true },
    // --- COMPLÉMENTS BANQUES, COOPÉRATIVES & CENTRE MÉDICAL SPÉCIALISÉ (BLOC 24C - CLÔTURE FINALE BUÉA) ---
    "scb cameroun - agence de buéa (molyko road - buéa)": { lat: 4.1552, lon: 9.2898, axe: true },
    "commercial bank of cameroon - cbc (molyko - buéa)": { lat: 4.1555, lon: 9.2894, axe: true },
    "buea police cooperative credit union ltd - bupccul (great soppo - buéa)": { lat: 4.1522, lon: 9.2518, axe: true },
    "fako heart centre buea (beside mountain hotel - buea town)": { lat: 4.1509, lon: 9.2294, axe: true }

  }
};


  
