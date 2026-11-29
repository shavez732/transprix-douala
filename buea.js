const configBuea = {
  nom: "Buéa",
  urlCSV: "",
  bareme: function(km) {
    
  },
  lieux: {
    "université de buéa (entrée principale - molyko)": { lat: 4.1532, lon: 9.2923, axe: true },
    "hôpital régional de buéa (buea town)": { lat: 4.1486, lon: 9.2370, axe: true },
    "commissariat central de buéa (buea town)": { lat: 4.1570, lon: 9.2309, axe: true },
    "gare routière mile 17 (mile 17 motor park - buéa)": { lat: 4.1558, lon: 9.2952, axe: true },
        // --- COMPLÉMENTS BERTOUA (AGENCES, HÔTELS & ÉTABLISSEMENTS) ---
    "planète voyages bertoua (carrefour face-à-face)": { lat: 4.5760, lon: 13.6850, axe: true },
    "hôtel pentagone (bertoua)": { lat: 4.5792, lon: 13.6768, axe: true },
    "hôtel floberna (derrière l'ancien hôpital régional - bertoua)": { lat: 4.5702, lon: 13.6992, axe: true },
    "institut supérieur d'agronomie (isa - nkolbikon i bertoua)": { lat: 4.5755, lon: 13.6642, axe: true },
    "cetic de bonis (quartier bonis - bertoua)": { lat: 4.5655, lon: 13.6520, axe: true },
    "lycée technique de bertoua kano": { lat: 4.5842, lon: 13.6818, axe: true },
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

  
