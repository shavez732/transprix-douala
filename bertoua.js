// Début de l'objet de configuration bertoua.js incluant le barème tarifaire moto/taxi et les 5 premiers repères géolocalisés (Hôtel de Ville, CHR, Ancien Hôpital, Aéroport, Rond-point central).
const configBertoua = {
  nom: "Bertoua",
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
    "communauté urbaine de bertoua (hôtel de ville)": { lat: 4.5778, lon: 13.6852, axe: true },
    "centre hospitalier régional de bertoua (nouveau chr)": { lat: 4.5839, lon: 13.6714, axe: true },
    "ancien hôpital régional de bertoua (rue de l'hôpital)": { lat: 4.5726, lon: 13.6980, axe: true },
    "aéroport de bertoua (kpokolota)": { lat: 4.5499, lon: 13.7259, axe: true },
    "rond-point central de bertoua (centre-ville)": { lat: 4.5755, lon: 13.6846, axe: true },
    // --- ADMINISTRATIONS, MAIRIES & SERVICES PUBLICS (BERTOUA) ---
    "mairie de bertoua 2ème (mokolo)": { lat: 4.5808, lon: 13.6868, axe: true },
    "poste centrale campost de bertoua (centre-ville)": { lat: 4.5774, lon: 13.6847, axe: true },
    "délégation régionale de la santé publique de l'est (bertoua)": { lat: 4.5782, lon: 13.6850, axe: true },
    "centre de vaccination international de bertoua": { lat: 4.5787, lon: 13.6845, axe: true },
    "fonds régional pour la promotion de la santé de l'est (bertoua)": { lat: 4.5792, lon: 13.6852, axe: true },
    // --- ADMINISTRATIONS, MAIRIES & SERVICES PUBLICS (SUITE - BERTOUA) ---
    "préfecture du lom-et-djérem (bertoua)": { lat: 4.5772, lon: 13.6836, axe: true },
    "mairie de bertoua 1er (centre-ville)": { lat: 4.5762, lon: 13.6855, axe: true },
    "sous-préfecture de bertoua 1er": { lat: 4.5765, lon: 13.6852, axe: true },
    "sous-préfecture de bertoua 2ème (mokolo)": { lat: 4.5812, lon: 13.6872, axe: true },
    "nouvel hôtel de ville de bertoua (koumé-bonis)": { lat: 4.5885, lon: 13.6745, axe: true },
    "palais de justice de bertoua (cour d'appel de l'est)": { lat: 4.5760, lon: 13.6838, axe: true },
    "tribunal de grande instance du lom-et-djérem": { lat: 4.5758, lon: 13.6840, axe: true },
    "prison centrale de bertoua": { lat: 4.5742, lon: 13.6815, axe: false },
    "agence régionale cnps de bertoua": { lat: 4.5768, lon: 13.6858, axe: true },
    "centre régional des impôts de l'est (bertoua)": { lat: 4.5770, lon: 13.6842, axe: true },
    // --- MARCHÉS & ESPACES COMMERCIAUX (BERTOUA) ---
    "marché central de bertoua (marché historique)": { lat: 4.5762, lon: 13.6860, axe: true },
    "marché mokolo de bertoua (mokolo ii)": { lat: 4.5818, lon: 13.6875, axe: true },
    "centre commercial mbartoua (centre-ville bertoua)": { lat: 4.5758, lon: 13.6852, axe: true },
    "marché de mandjou (sortie est bertoua)": { lat: 4.5938, lon: 13.7395, axe: true },
    "marché de tigaza (bertoua)": { lat: 4.5795, lon: 13.6915, axe: true },
    "marché d'enia (bertoua)": { lat: 4.5715, lon: 13.6795, axe: true },
    "marché de kano (bertoua)": { lat: 4.5845, lon: 13.6820, axe: false },
    "marché de ndemba (bertoua)": { lat: 4.5825, lon: 13.6765, axe: false },
    "supermarché spar bertoua (centre-ville)": { lat: 4.5760, lon: 13.6848, axe: true },
    "boutiques modernes du quartier haoussa (bertoua)": { lat: 4.5785, lon: 13.6865, axe: true },
    // --- UNIVERSITÉS, FACULTÉS, LYCÉES, COLLÈGES & INSTITUTS (BERTOUA) ---
    "université de bertoua (rectorat - koumé-bonis)": { lat: 4.5912, lon: 13.6718, axe: true },
    "école normale supérieure (ens bertoua)": { lat: 4.5925, lon: 13.6705, axe: true },
    "institut supérieur d'agriculture, du bois, de l'eau et de l'environnement (isabee - bertoua)": { lat: 4.5905, lon: 13.6725, axe: true },
    "lycée scientifique de bertoua (quartier administratif)": { lat: 4.5785, lon: 13.6815, axe: true },
    "lycée bilingue de bertoua (tigaza)": { lat: 4.5792, lon: 13.6935, axe: true },
    "lycée classique de bertoua": { lat: 4.5748, lon: 13.6828, axe: true },
    "lycée technique de bertoua (kpokolota)": { lat: 4.5625, lon: 13.7085, axe: true },
    "lycée de mandjou (bertoua)": { lat: 4.5945, lon: 13.7380, axe: true },
    "collège bilingue adventiste de bertoua": { lat: 4.5815, lon: 13.6890, axe: false },
    "collège teerenstra de bertoua (catholique)": { lat: 4.5735, lon: 13.6865, axe: true },
    // --- SANTÉ & PHARMACIES (BERTOUA) ---
    "centre de santé intégré (csi) de mokolo 1 (bertoua)": { lat: 4.5781, lon: 13.6855, axe: true },
    "grande pharmacie de l'est (carrefour teerenstra - nkolbikon)": { lat: 4.5744, lon: 13.6646, axe: true },
    "pharmacie lobelie (n1 bertoua)": { lat: 4.5743, lon: 13.6902, axe: true },
    "pharmacie générale de bertoua (centre-ville)": { lat: 4.5753, lon: 13.6811, axe: true },
    "pharmacie la gloire (bertoua)": { lat: 4.5780, lon: 13.6957, axe: true },
    "pharmacie de l'espoir (bertoua)": { lat: 4.5796, lon: 13.7064, axe: true },
    "caphavet bertoua (centre-ville)": { lat: 4.5733, lon: 13.6848, axe: true },
    // --- CARREFOURS MAJEURS & QUARTIERS PRINCIPAUX (BERTOUA) ---
    "carrefour mokolo (bertoua)": { lat: 4.5805, lon: 13.6865, axe: true },
    "carrefour tigaza (bertoua)": { lat: 4.5788, lon: 13.6910, axe: true },
    "carrefour enia (sortie ouest / yaoundé)": { lat: 4.5712, lon: 13.6790, axe: true },
    "carrefour mandjou (sortie est / batouri)": { lat: 4.5935, lon: 13.7390, axe: true },
    "carrefour ndemba (bertoua)": { lat: 4.5820, lon: 13.6760, axe: true },
    "carrefour kano (bertoua)": { lat: 4.5840, lon: 13.6815, axe: true },
    "carrefour yadéme (bertoua)": { lat: 4.5738, lon: 13.6895, axe: true },
    "quartier haoussa (bertoua)": { lat: 4.5782, lon: 13.6862, axe: true },
    "quartier koumé-bonis (bertoua)": { lat: 4.5895, lon: 13.6730, axe: true },
    "quartier kpokolota (bertoua)": { lat: 4.5585, lon: 13.7150, axe: true },
    // --- HÔTELS, RÉSIDENCES & AUBERGES (BERTOUA) ---
    "mansa hôtel (route d30 - plateau bertoua)": { lat: 4.5768, lon: 13.6815, axe: true },
    "hôtel massoh (bertoua)": { lat: 4.5729, lon: 13.6573, axe: true },
    "hôtel résidence le faon (côté collège adventiste - bertoua)": { lat: 4.5742, lon: 13.6759, axe: true },
    "résidence des chérubins (mbanwele - carrefour brasseries)": { lat: 4.5831, lon: 13.6829, axe: true },
    "résidence pulchérie bertoua": { lat: 4.5704, lon: 13.6806, axe: true },
    "christianna hôtel (bertoua)": { lat: 4.5813, lon: 13.6743, axe: true },
    "prestige hôtel (côté mairie bertoua 2ème - descente camp sic)": { lat: 4.5806, lon: 13.6865, axe: true },
        // --- STATIONS-SERVICE & DÉPÔTS PÉTROLIERS (BERTOUA) ---
    "station totalenergies mandjou (route nationale 10 - bertoua)": { lat: 4.5837, lon: 13.7217, axe: true },
    "station totalenergies centre-ville (bertoua 2 - bonjour)": { lat: 4.5762, lon: 13.6848, axe: true },
    "station tradex entrée ouest (axe yaoundé - bonis)": { lat: 4.5614, lon: 13.6431, axe: true },
    "station tradex kano (bertoua)": { lat: 4.5842, lon: 13.6818, axe: true },
    "station tradex centre-ville (bertoua)": { lat: 4.5758, lon: 13.6855, axe: true },
    "centre emplisseur gaz scdp de bertoua (route de bélabo - bonis)": { lat: 4.5985, lon: 13.6580, axe: true },
    // --- GARES ROUTIÈRES DE BERTOUA ---
    "gare routière centrale de bertoua (marché central)": { lat: 4.5765, lon: 13.6862, axe: true },
    "gare routière de mandjou (axe batouri - garoua-boulaï)": { lat: 4.5936, lon: 13.7392, axe: true },
    "gare routière d'enia (axe yaoundé - abong-mbang)": { lat: 4.5714, lon: 13.6792, axe: true },
    "gare routière de nkolbikon (axe bélabo - deng-deng)": { lat: 4.5752, lon: 13.6635, axe: true },
    // --- AGENCES DE VOYAGES DE BERTOUA ---
    "agence touristique express voyages (bertoua)": { lat: 4.5760, lon: 13.6852, axe: true },
    "agence danay express (bertoua)": { lat: 4.5762, lon: 13.6854, axe: true },
    "agence général express voyages (bertoua)": { lat: 4.5758, lon: 13.6848, axe: true },
    "agence buca voyages (bertoua)": { lat: 4.5764, lon: 13.6858, axe: true },
    "agence guarantee express voyages (bertoua)": { lat: 4.5756, lon: 13.6845, axe: true },
    "agence alliance voyages / avenir du kadey (bertoua)": { lat: 4.5768, lon: 13.6860, axe: true },
    // --- BANQUES DE BERTOUA ---
    "afriland first bank bertoua (46 avenue haye ndiba)": { lat: 4.5724, lon: 13.6805, axe: true },
    "afriland first bank bertoua 2 (yadéme - marché central)": { lat: 4.5752, lon: 13.6865, axe: true },
    "beac (banque des états de l'afrique centrale - bertoua)": { lat: 4.5775, lon: 13.6838, axe: true },
    "bicec bertoua (centre-ville)": { lat: 4.5762, lon: 13.6852, axe: true },
    "société générale cameroun (sgc bertoua)": { lat: 4.5758, lon: 13.6848, axe: true },
    "cca bank bertoua (centre-ville)": { lat: 4.5754, lon: 13.6842, axe: true },
    "uba cameroun bertoua (centre-ville)": { lat: 4.5760, lon: 13.6850, axe: true },
    "camtel direction régionale de l'est (bertoua)": { lat: 4.5749, lon: 13.6818, axe: true },
    "agence principale mtn cameroon bertoua": { lat: 4.5749, lon: 13.6818, axe: true },
    "agence principale orange cameroun bertoua (centre-ville)": { lat: 4.5756, lon: 13.6845, axe: true },
    "eneo cameroun direction régionale de l'est (bertoua)": { lat: 4.5778, lon: 13.6842, axe: true },
    "camwater direction régionale de l'est (bertoua)": { lat: 4.5776, lon: 13.6840, axe: true },
    // --- SÉCURITÉ, POLICE & GENDARMERIE (BERTOUA) ---
    "délégation régionale de la sûreté nationale de l'est (drsn bertoua)": { lat: 4.5768, lon: 13.6832, axe: true },
    "commissariat central de bertoua (centre-ville)": { lat: 4.5762, lon: 13.6845, axe: true },
    "commissariat de sécurité publique du 1er arrondissement (bertoua)": { lat: 4.5755, lon: 13.6858, axe: true },
    "commissariat de sécurité publique du 2ème arrondissement (mokolo - bertoua)": { lat: 4.5810, lon: 13.6870, axe: true },
    "légion de gendarmerie de l'est (bertoua)": { lat: 4.5765, lon: 13.6825, axe: true },
    "brigade de gendarmerie de bertoua (centre)": { lat: 4.5758, lon: 13.6835, axe: true },
    "brigade de gendarmerie de mandjou (bertoua)": { lat: 4.5932, lon: 13.7385, axe: true },
    "compagnie des sapeurs-pompiers de bertoua (tigaza)": { lat: 4.5795, lon: 13.6920, axe: true },
    // --- LIEUX DE CULTE EMBLÉMATIQUES (BERTOUA) ---
    "cathédrale de la sainte-famille de bertoua": { lat: 4.5777, lon: 13.6837, axe: true },
    "grande mosquée centrale de bertoua": { lat: 4.5758, lon: 13.6963, axe: true },
    "paroisse église évangélique du cameroun (eec de bodomo - bertoua)": { lat: 4.5791, lon: 13.6802, axe: true },
    "grande mosquée de dabadji (bertoua)": { lat: 4.6131, lon: 13.6489, axe: true },
    // --- MOSQUÉES DE QUARTIERS & PAROISSES SUPPLÉMENTAIRES (BERTOUA) ---
    "mosquée ibn taymiya de bertoua (rue zatao nestor)": { lat: 4.5726, lon: 13.6834, axe: true },
    "paroisse eec d'enia (bertoua)": { lat: 4.5837, lon: 13.7062, axe: true },
    "mosquée de bertoua (secteur tigaza)": { lat: 4.5758, lon: 13.6963, axe: true },
    "mission du plein évangile de nkolbikon (bertoua)": { lat: 4.5750, lon: 13.6640, axe: true },
    // --- ZONES INDUSTRIELLES, USINES & INFRASTRUCTURES TECHNIQUES (BERTOUA) ---
    "zone industrielle magzi de mandjou-kano (bertoua)": { lat: 4.5880, lon: 13.7150, axe: true },
    "brasseries du cameroun (dépôt & usine bertoua)": { lat: 4.5825, lon: 13.6832, axe: true },
    "centrale thermique eneo de bertoua (tigaza)": { lat: 4.5798, lon: 13.6945, axe: true },
    "station de traitement camwater de bertoua": { lat: 4.5855, lon: 13.6805, axe: false },
    // --- MOSQUÉES TRÈS FRÉQUENTÉES DE BERTOUA ---
    "mosquée rahma (carrefour plateau - bertoua)": { lat: 4.5682, lon: 13.6818, axe: true },
    "mosquée garage japonais (bertoua)": { lat: 4.5688, lon: 13.6836, axe: true },
    "mosquée centrale quartier haoussa (bertoua)": { lat: 4.5697, lon: 13.6853, axe: true },
    "mosquée foulbé de bertoua": { lat: 4.5705, lon: 13.6840, axe: true },
    // --- PAROISSES, ÉGLISES & TEMPLES SUPPLÉMENTAIRES (BERTOUA) ---
    "paroisse sainte-thérèse de l'enfant jésus de bertoua": { lat: 4.5742, lon: 13.6652, axe: true },
    "église presbytérienne camerounaise (epc paroisse de bertoua)": { lat: 4.5768, lon: 13.6812, axe: true },
    "église adventiste du septième jour de bertoua (boma)": { lat: 4.5812, lon: 13.6888, axe: true },
    "paroisse catholique saint-joseph de mandjou (bertoua)": { lat: 4.5940, lon: 13.7385, axe: true },
    // --- STADES, COMPLEXES SPORTIFS, CULTURE & LOISIRS (BERTOUA) ---
    "stade municipal / départemental de bertoua (route d30)": { lat: 4.5872, lon: 13.6831, axe: true },
    "complexe sportif de tigaza (bertoua)": { lat: 4.5782, lon: 13.6942, axe: true },
    "stade du cenajes de bertoua": { lat: 4.5790, lon: 13.6810, axe: true },
    "village artisanal régional de bertoua (varb)": { lat: 4.5768, lon: 13.6845, axe: true },
    "parc sembe de bertoua (espace vert c2d)": { lat: 4.5775, lon: 13.6868, axe: true },
    // --- AUTRES QUARTIERS RÉSIDENTIELS & CARREFOURS SECONDAIRES (BERTOUA) ---
    "quartier nkolbikon (chef-lieu bertoua 1er)": { lat: 4.5750, lon: 13.6645, axe: true },
    "quartier birpondo (bertoua 1er)": { lat: 4.5685, lon: 13.6720, axe: false },
    "quartier mokolo i (bertoua)": { lat: 4.5785, lon: 13.6858, axe: true },
    "quartier yadéme (centre-ville bertoua)": { lat: 4.5742, lon: 13.6885, axe: true },
    "quartier bodomo (bertoua)": { lat: 4.5795, lon: 13.6798, axe: false },
    "quartier madagascar (bertoua)": { lat: 4.5812, lon: 13.6815, axe: false },
    "quartier bamvelé (centre-ville bertoua)": { lat: 4.5765, lon: 13.6872, axe: true },
    "quartier bonis (sortie ouest - bertoua)": { lat: 4.5655, lon: 13.6520, axe: true },
    "quartier gbakombo (bertoua 1er)": { lat: 4.5720, lon: 13.6610, axe: false },
    "quartier sembé (bertoua)": { lat: 4.5778, lon: 13.6865, axe: false },
    "quartier mokolo ii (bertoua)": { lat: 4.5815, lon: 13.6878, axe: true },
    "quartier mokolo iii (bertoua)": { lat: 4.5835, lon: 13.6895, axe: false },
    "quartier mokolo iv (bertoua)": { lat: 4.5855, lon: 13.6915, axe: false },
    "quartier ndemnam (bertoua)": { lat: 4.5718, lon: 13.6945, axe: false },
    "quartier ndeng-ndeng (bertoua)": { lat: 4.5680, lon: 13.6990, axe: false },
    // --- AXES ROUTIERS PRINCIPAUX, PONTS, AVENUES & RUES CLÉS (BERTOUA) ---
    "route nationale n°10 (axe bonis - centre-ville bertoua)": { lat: 4.5685, lon: 13.6680, axe: true },
    "route nationale n°1 (axe bertoua - mandjou - garoua-boulaï)": { lat: 4.5865, lon: 13.7120, axe: true },
    "route départementale d30 (axe plateau - koumé-bonis)": { lat: 4.5845, lon: 13.6790, axe: true },
    "avenue haye ndiba (centre-ville bertoua)": { lat: 4.5735, lon: 13.6815, axe: true },
    "pont sur le djadombé (centre-ville - bertoua)": { lat: 4.5762, lon: 13.6882, axe: true },
    "pont sur le monou (bertoua)": { lat: 4.5715, lon: 13.6745, axe: true },
    "rue zatao nestor (centre-ville bertoua)": { lat: 4.5728, lon: 13.6836, axe: true },
    "rue de l'hôpital (ancien hôpital régional - bertoua)": { lat: 4.5730, lon: 13.6965, axe: true },
    "avenue de l'indépendance (quartier administratif - bertoua)": { lat: 4.5770, lon: 13.6838, axe: true },
    "carrefour bonis (sortie ouest / route de bélabo - bertoua)": { lat: 4.5650, lon: 13.6505, axe: true },
    // --- ÉCOLES NORMALES, ÉCOLES PRIMAIRES & ÉTABLISSEMENTS SUPPLÉMENTAIRES (BERTOUA) ---
    "école normale d'instituteurs de l'enseignement général (enieg de bertoua)": { lat: 4.5798, lon: 13.6805, axe: true },
    "école normale d'instituteurs de l'enseignement technique (eniet de bertoua)": { lat: 4.5815, lon: 13.6790, axe: true },
    "école publique du centre de bertoua (groupe 1 & 2)": { lat: 4.5758, lon: 13.6838, axe: true },
    "école publique d'application de bertoua": { lat: 4.5782, lon: 13.6812, axe: true },
    "école publique de mokolo (bertoua)": { lat: 4.5802, lon: 13.6860, axe: true },
    "lycée technique de kpokolota (bertoua)": { lat: 4.5618, lon: 13.7110, axe: true },
    "lycée bilingue de nkolbikon (bertoua)": { lat: 4.5755, lon: 13.6638, axe: true },
    "collège privé laïc de l'est (bertoua)": { lat: 4.5772, lon: 13.6880, axe: false },
    "école publique de tigaza (bertoua)": { lat: 4.5786, lon: 13.6922, axe: true },
    "école publique d'enia (bertoua)": { lat: 4.5720, lon: 13.6802, axe: true },
    // --- HÔTELS, AUBERGES & RÉSIDENCES SUPPLÉMENTAIRES (BERTOUA) ---
    "hôtel sun city (mokolo i - bertoua)": { lat: 4.5778, lon: 13.6828, axe: true },
    "phoenix palace hotel (gare routière - bertoua)": { lat: 4.5764, lon: 13.6858, axe: true },
    "hôtel de paris (centre-ville bertoua)": { lat: 4.5752, lon: 13.6842, axe: true },
    "hôtel martino (koumé-bonis - bertoua)": { lat: 4.5880, lon: 13.6755, axe: true },
    "hôtellerie marie étoile du matin (rue ayem etienne - bertoua)": { lat: 4.5738, lon: 13.6825, axe: true },
    "résidence nyabaye (bertoua)": { lat: 4.5765, lon: 13.6812, axe: true },
    "talma hotel (bertoua)": { lat: 4.5750, lon: 13.6835, axe: true },
    "barrage de retenue d'eau de bertoua (camwater)": { lat: 4.5945, lon: 13.6860, axe: false },
    "rivière djadombé (cours d'eau urbain - bertoua)": { lat: 4.5760, lon: 13.6890, axe: true },
    "carrefour sortie deng-deng / bélabo (route de bonis - bertoua)": { lat: 4.5710, lon: 13.6525, axe: true },
    // --- DÉLÉGATIONS RÉGIONALES DE L'EST (BERTOUA - PARTIE 1) ---
    "délégation régionale des enseignements secondaires (dres est - bertoua)": { lat: 4.5772, lon: 13.6838, axe: true },
    "délégation régionale de l'éducation de base (dreb est - bertoua)": { lat: 4.5770, lon: 13.6840, axe: true },
    // --- DÉLÉGATIONS RÉGIONALES DE L'EST (BERTOUA - PARTIE 2) ---
    "délégation régionale des travaux publics de l'est (drtp bertoua)": { lat: 4.5768, lon: 13.6834, axe: true },
    "délégation régionale des transports de l'est (drt bertoua)": { lat: 4.5766, lon: 13.6836, axe: true },
    "délégation régionale des domaines et affaires foncières (drdcaf est - bertoua)": { lat: 4.5774, lon: 13.6832, axe: true },
    // --- DÉLÉGATIONS RÉGIONALES DE L'EST (BERTOUA - PARTIE 3) ---
    "délégation régionale de la fonction publique de l'est (minfopra bertoua)": { lat: 4.5776, lon: 13.6836, axe: true },
    "délégation régionale du commerce de l'est (mincommerce bertoua)": { lat: 4.5764, lon: 13.6844, axe: true },
    "délégation régionale des forêts et de la faune de l'est (minfof bertoua)": { lat: 4.5780, lon: 13.6828, axe: true },
    // --- DÉLÉGATIONS RÉGIONALES DE L'EST (BERTOUA - PARTIE 4) ---
    "délégation régionale de l'agriculture et du développement rural (minader est - bertoua)": { lat: 4.5778, lon: 13.6830, axe: true },
    "délégation régionale de l'eau et de l'énergie de l'est (minee bertoua)": { lat: 4.5769, lon: 13.6839, axe: true },
    "délégation régionale de l'élevage, des pêches et des industries animales (minepia est - bertoua)": { lat: 4.5782, lon: 13.6826, axe: true },
    // --- DÉLÉGATIONS RÉGIONALES SUPPLÉMENTAIRES DE L'EST (BERTOUA - PARTIE 1) ---
    "délégation régionale des mines, de l'industrie et du développement technologique (minmidt est - bertoua)": { lat: 4.5762, lon: 13.6832, axe: true },
    "délégation régionale de l'environnement, de la protection de la nature (minepded est - bertoua)": { lat: 4.5775, lon: 13.6824, axe: true },
    "délégation régionale de l'emploi et de la formation professionnelle (minefop est - bertoua)": { lat: 4.5771, lon: 13.6846, axe: true },
    // --- DÉLÉGATIONS RÉGIONALES SUPPLÉMENTAIRES DE L'EST (BERTOUA - PARTIE 2) ---
    "délégation régionale des arts et de la culture de l'est (minac bertoua)": { lat: 4.5767, lon: 13.6848, axe: true },
    "délégation régionale du tourisme et des loisirs de l'est (mintoul bertoua)": { lat: 4.5765, lon: 13.6850, axe: true },
    "délégation régionale des petites et moyennes entreprises de l'est (minpmeesa bertoua)": { lat: 4.5773, lon: 13.6844, axe: true },
    // --- SERVICES PUBLICS & INSTITUTIONS RÉGIONALES (BERTOUA) ---
    "antenne régionale feicom de l'est (bertoua)": { lat: 4.5889, lon: 13.6718, axe: true },
    "station régionale crtv de l'est (bertoua)": { lat: 4.5772, lon: 13.6845, axe: true },
    "secteur & brigade mobile des douanes de l'est (bertoua)": { lat: 4.5768, lon: 13.6842, axe: true },
    // --- UNIVERSITÉS PRIVÉES, ÉCOLES SUPÉRIEURES & CENTRES DE FORMATION (BERTOUA) ---
    "institut universitaire catholique de bertoua (iucab - nkolbikon)": { lat: 4.5781, lon: 13.6636, axe: true },
    "centre lassalien de formation professionnelle de kano (celafop - bertoua)": { lat: 4.5842, lon: 13.6815, axe: true },
    "école supérieure des sciences de l'urbanisme et du tourisme (essut - bertoua)": { lat: 4.5812, lon: 13.6865, axe: true },
    // --- CENTRES DE FORMATION & ÉCOLES SUPPLÉMENTAIRES (BERTOUA) ---
    "centre de formation professionnelle de référence de bertoua (ceprohtoul - bonis)": { lat: 4.5735, lon: 13.6550, axe: true },
    "école supérieure de transformation des mines et ressources énergétiques (estm - bertoua)": { lat: 4.5918, lon: 13.6712, axe: true },
    "centre de formation par alternance des jeunes femmes de bertoua (cefaf)": { lat: 4.5775, lon: 13.6852, axe: true },
    // --- BANQUES SUPPLÉMENTAIRES, MICROFINANCES & ÉTABLISSEMENTS FINANCIERS (BERTOUA) ---
    "express union bertoua (agence centrale)": { lat: 4.5765, lon: 13.6855, axe: true },
    "acep cameroun agence bertoua (quartier bamvelé)": { lat: 4.5762, lon: 13.6870, axe: true },
    "mufid de bertoua (ex-mc2 - centre-ville)": { lat: 4.5758, lon: 13.6848, axe: true },
    "ecobank cameroun bertoua (centre-ville)": { lat: 4.5754, lon: 13.6844, axe: true },
    // --- BANQUES & MICROFINANCES SUPPLÉMENTAIRES (BERTOUA) ---
    "bgfi bank bertoua (route nationale 10)": { lat: 4.5774, lon: 13.6861, axe: true },
    "crédit du sahel bertoua (marché central)": { lat: 4.5746, lon: 13.6824, axe: true },
    "ace finance bertoua (nkolbikon - station mobylium)": { lat: 4.5748, lon: 13.6648, axe: true },
    "express union bertoua 6 (entrée hôpital régional)": { lat: 4.5835, lon: 13.6718, axe: true },
    // --- PHARMACIES SUPPLÉMENTAIRES & CENTRES DE SANTÉ (BERTOUA) ---
    "pharmacie de mokolo (avenue mbartoua - bertoua)": { lat: 4.5808, lon: 13.6865, axe: true },
    "pharmacie stella (quartier bamvelé - bertoua)": { lat: 4.5764, lon: 13.6872, axe: true },
    "centre de santé catholique de nkolbikon (bertoua)": { lat: 4.5752, lon: 13.6642, axe: true },
    "pmi de bertoua (protection maternelle et infantile)": { lat: 4.5776, lon: 13.6848, axe: true },
    // --- CENTRES DE SANTÉ INTÉGRÉS & HÔPITAL MILITAIRE (BERTOUA) ---
    "hôpital militaire de bertoua (garnison - place des fêtes)": { lat: 4.5772, lon: 13.6828, axe: true },
    "centre de santé intégré (csi) de mandjou (bertoua)": { lat: 4.5935, lon: 13.7385, axe: true },
    "centre de santé intégré (csi) de tigaza (bertoua)": { lat: 4.5788, lon: 13.6928, axe: true },
    "centre de santé intégré (csi) de kano (bertoua)": { lat: 4.5844, lon: 13.6818, axe: true },
    // --- PLACE DES FÊTES, MONUMENTS & SITES CIVIQUES (BERTOUA) ---
    "place des fêtes de bertoua (plateau - boulevard central)": { lat: 4.5768, lon: 13.6836, axe: true },
    "place des fêtes mbartoua (complexe de bertoua 1er)": { lat: 4.5758, lon: 13.6852, axe: true },
    "monument du rond-point central de bertoua (centre-ville)": { lat: 4.5755, lon: 13.6846, axe: true },
    "camp sic de bertoua (quartier mokolo)": { lat: 4.5806, lon: 13.6862, axe: true },
    // --- SALLES DES FÊTES, CENTRES CULTURELS & ESPACES COMMUNAUTAIRES (BERTOUA) ---
    "salle polyvalente joseph charles doumba (esplanade mairie bertoua 1er)": { lat: 4.5763, lon: 13.6856, axe: true },
    "espace culturel pôle artcam (face centre linguistique - bertoua)": { lat: 4.5770, lon: 13.6848, axe: true },
    "centre linguistique régional de l'est (bertoua)": { lat: 4.5772, lon: 13.6850, axe: true },
    "centre culturel régional de l'est (minac - bertoua)": { lat: 4.5767, lon: 13.6848, axe: true },
    // --- SUPERMARCHÉS, BOULANGERIES & PÂTISSERIES (BERTOUA) ---
    "boulangerie & pâtisserie saker bertoua (centre-ville)": { lat: 4.5758, lon: 13.6850, axe: true },
    "boulangerie moderne de bertoua (avenue centrale)": { lat: 4.5762, lon: 13.6846, axe: true },
    "supermarché mbartoua (centre commercial - bertoua)": { lat: 4.5758, lon: 13.6852, axe: true },
    "boulangerie de mokolo (axe marché mokolo - bertoua)": { lat: 4.5812, lon: 13.6870, axe: true },
    // --- SUPERMARCHÉS, MARCHÉ MODERNE & ESPACES COMMERCIAUX (BERTOUA) ---
    "marché moderne de nkolbikon (bertoua)": { lat: 4.5760, lon: 13.6648, axe: true },
    "supermarché du renouveau (entrée sous-préfecture - bertoua)": { lat: 4.5766, lon: 13.6854, axe: true },
    "quincaillerie la régionale (quartier bamvelé - bertoua)": { lat: 4.5762, lon: 13.6870, axe: true },
    "galerie populaire de bertoua (rue dogoua keman)": { lat: 4.5754, lon: 13.6845, axe: true },
    // --- CARREFOURS DE QUARTIERS SECONDAIRES & POINTS DE REPÈRE (BERTOUA) ---
    "carrefour brasseries (mbanwele - bertoua)": { lat: 4.5831, lon: 13.6829, axe: true },
    "carrefour teerenstra (nkolbikon - bertoua)": { lat: 4.5744, lon: 13.6646, axe: true },
    "carrefour camp sic (descente mokolo - bertoua)": { lat: 4.5806, lon: 13.6865, axe: true },
    "carrefour météo (bertoua)": { lat: 4.5700, lon: 13.6845, axe: true },
    // --- CARREFOURS & POINTS DE REPÈRE SUPPLÉMENTAIRES (BERTOUA) ---
    "carrefour évêché (plateau - bertoua)": { lat: 4.5778, lon: 13.6836, axe: true },
    "carrefour hôpital régional (koumé-bonis - bertoua)": { lat: 4.5838, lon: 13.6716, axe: true },
    "carrefour gbakombo (bertoua 1er)": { lat: 4.5722, lon: 13.6615, axe: true },
    "carrefour sembé (centre-ville bertoua)": { lat: 4.5776, lon: 13.6866, axe: true },
    // --- CASERNES, ESCADRONS & POSTES DE SÉCURITÉ SUPPLÉMENTAIRES (BERTOUA) ---
    "gendarmerie de nkolbikon (n1 - bertoua)": { lat: 4.5716, lon: 13.6592, axe: true },
    "groupement mobile d'intervention (gmi) de tigaza (bertoua)": { lat: 4.5792, lon: 13.6925, axe: true },
    "poste de police de mandjou (bertoua)": { lat: 4.5938, lon: 13.7388, axe: true },
    "groupe d'escadrons n°4 / escadron mobile de gendarmerie (bertoua)": { lat: 4.5768, lon: 13.6822, axe: true },
    // --- SERVICES JUDICIAIRES, ADMINISTRATIONS & STRUCTURES SOCIALES (BERTOUA) ---
    "tribunal administratif de l'est (rue de l'indépendance - yadémé)": { lat: 4.5758, lon: 13.6842, axe: true },
    "délégation régionale des affaires sociales de l'est (minas bertoua)": { lat: 4.5772, lon: 13.6836, axe: true },
    "délégation régionale de la promotion de la femme et de la famille (minproff est)": { lat: 4.5785, lon: 13.6854, axe: true },
    "croix-rouge camerounaise (comité régional de l'est - bertoua)": { lat: 4.5764, lon: 13.6848, axe: true },
    // --- HÔTELS & RÉSIDENCES SUPPLÉMENTAIRES VÉRIFIÉS (BERTOUA) ---
    "andrea hotel (quartier italie - bertoua)": { lat: 4.5795, lon: 13.6885, axe: true },
    "hôtel martino (route nationale 10 - entrée bertoua)": { lat: 4.5591, lon: 13.6398, axe: true },
    "résidence meublée afranel (enia rue des bœufs - route de l'aéroport)": { lat: 4.5665, lon: 13.6920, axe: true },
    "hôtel le montagnia (bertoua)": { lat: 4.5770, lon: 13.6858, axe: true },
    // --- HÔTELS, AUBERGES & RÉSIDENCES SUPPLÉMENTAIRES (SUITE - BERTOUA) ---
    "neslanne hotel (quartier mokolo - bertoua)": { lat: 4.5810, lon: 13.6868, axe: true },
    "hôtel le rocher (centre-ville bertoua)": { lat: 4.5762, lon: 13.6845, axe: true },
    "auberge de mandjou (route nationale 10 - bertoua)": { lat: 4.5936, lon: 13.7392, axe: true },
    "résidence nyanganza (plateau - bertoua)": { lat: 4.5774, lon: 13.6832, axe: true },
    // --- STATIONS-SERVICE SUPPLÉMENTAIRES & DÉPÔTS DE GAZ (BERTOUA) ---
    "station ola energy centre-ville (bertoua)": { lat: 4.5760, lon: 13.6844, axe: true },
    "station bocam mandjou (route nationale 10 - bertoua)": { lat: 4.5934, lon: 13.7388, axe: true },
    "station neptune oil nkolbikon (bertoua)": { lat: 4.5746, lon: 13.6648, axe: true },
    "dépôt gaz camgaz / sctm bertoua (centre-ville)": { lat: 4.5768, lon: 13.6860, axe: true },
    // --- CLINIQUES PRIVÉES & PHARMACIES SUPPLÉMENTAIRES (BERTOUA) ---
    "hope clinic (koumé-bonis - face ateliers municipaux bertoua)": { lat: 4.5882, lon: 13.6738, axe: true },
    "clinique mael (quartier mokolo - bertoua)": { lat: 4.5806, lon: 13.6864, axe: true },
    "clinique médicale sainte-hélène (nkolbikon - bertoua)": { lat: 4.5748, lon: 13.6644, axe: true },
    "pharmacie de bertoua (face services du gouverneur)": { lat: 4.5756, lon: 13.6835, axe: true },
    // --- CLINIQUES & PHARMACIES COMPLÉMENTAIRES (BERTOUA) ---
    "clinique de l'espérance de bertoua (plateau)": { lat: 4.5768, lon: 13.6828, axe: true },
    "clinique sainte-thérèse de bonis (bertoua)": { lat: 4.5662, lon: 13.6535, axe: true },
    "pharmacie du marché central de bertoua (marché historique)": { lat: 4.5760, lon: 13.6862, axe: true },
    "centre médical cnps de bertoua (quartier administratif)": { lat: 4.5768, lon: 13.6858, axe: true },
    // --- LIEUX DE LOISIRS, CINÉMA & RESTAURANTS CÉLÈBRES (BERTOUA) ---
    "new cinéma de bertoua (centre-ville)": { lat: 4.5756, lon: 13.6823, axe: true },
    "restaurant la petite pygmée (quartier mokolo - bertoua)": { lat: 4.5812, lon: 13.6872, axe: true },
    "forest meal restaurant (rue sembe lecco - bertoua)": { lat: 4.5827, lon: 13.6792, axe: true },
    "bh apero club & restaurant (bertoua)": { lat: 4.5851, lon: 13.6812, axe: true },
    "restaurant soleil d'épice (bertoua)": { lat: 4.5861, lon: 13.6872, axe: true },
    // --- AUTRES RESTAURANTS & ESPACES DÉTENTE RÉPUTÉS (BERTOUA) ---
    "le délice sucré salé (centre-ville - bertoua)": { lat: 4.5760, lon: 13.6850, axe: true },
    "restaurant la kribienne (centre-ville - bertoua)": { lat: 4.5756, lon: 13.6848, axe: true },
    "les délices d'afrique restaurant bar grillades (mokolo 1 - bertoua)": { lat: 4.5858, lon: 13.6838, axe: true },
    "restaurant-bar ébène (chefferie de kano - bertoua)": { lat: 4.5842, lon: 13.6818, axe: true },
    // --- ESPACES DE LOISIRS, LOUNGES & RESTAURANTS SUPPLÉMENTAIRES (BERTOUA) ---
    "le black dream's (carrefour hôpital régional - bertoua)": { lat: 4.5838, lon: 13.6716, axe: true },
    "grand palace night club (quartier bamvelé - bertoua)": { lat: 4.5764, lon: 13.6872, axe: true },
    "le milano lounge (centre-ville - bertoua)": { lat: 4.5758, lon: 13.6848, axe: true },
    "complexe hôtelier rosata (quartier kpokolota - bertoua)": { lat: 4.5585, lon: 13.7150, axe: true },
    // --- SITES ENVIRONNEMENTAUX, CIMETIÈRES & INFRASTRUCTURES URBAINES (BERTOUA) ---
    "décharge municipale hysacam de bertoua (axe mandjou)": { lat: 4.5960, lon: 13.7450, axe: false },
    "base opérationnelle hysacam de bertoua (tigaza)": { lat: 4.5790, lon: 13.6930, axe: true },
    "cimetière municipal de bertoua (quartier enia)": { lat: 4.5705, lon: 13.6775, axe: false },
    "abattoir municipal de bertoua (quartier haoussa)": { lat: 4.5792, lon: 13.6875, axe: false },
    // --- ENTRÉES & SORTIES MAJEURES DE LA VILLE (AXES INTERURBAINS BERTOUA) ---
    "sortie est de bertoua (axe mandjou - batouri / yokadouma)": { lat: 4.5955, lon: 13.7460, axe: true },
    "sortie nord de bertoua (axe n1 - garoua-boulaï / ngaoundéré)": { lat: 4.6120, lon: 13.7280, axe: true },
    "sortie sud de bertoua (axe n10 - abong-mbang / yaoundé)": { lat: 4.5580, lon: 13.6350, axe: true },
    "sortie ouest de bertoua (axe bonis - bélabo / deng-deng)": { lat: 4.5735, lon: 13.6480, axe: true },
    // --- REPERES FINAUX & CLÔTURE (BERTOUA) ---
    "jardin public du palais (c2d - centre-ville bertoua)": { lat: 4.5764, lon: 13.6840, axe: true },
    "jardin public d'enia (c2d - bertoua)": { lat: 4.5724, lon: 13.6808, axe: true },
    "antenne régionale elecam de l'est (plateau - bertoua)": { lat: 4.5771, lon: 13.6837, axe: true },
    "trésorerie générale de l'est (quartier administratif - bertoua)": { lat: 4.5769, lon: 13.6833, axe: true }
        // --- COMPLÉMENTS BERTOUA (AGENCES, HÔTELS & ÉTABLISSEMENTS) ---
    "planète voyages bertoua (carrefour face-à-face)": { lat: 4.5760, lon: 13.6850, axe: true },
    "hôtel pentagone (bertoua)": { lat: 4.5792, lon: 13.6768, axe: true },
    "hôtel floberna (derrière l'ancien hôpital régional - bertoua)": { lat: 4.5702, lon: 13.6992, axe: true },
    "institut supérieur d'agronomie (isa - nkolbikon i bertoua)": { lat: 4.5755, lon: 13.6642, axe: true },
    "cetic de bonis (quartier bonis - bertoua)": { lat: 4.5655, lon: 13.6520, axe: true },
    "lycée technique de bertoua kano": { lat: 4.5842, lon: 13.6818, axe: true },
// --- COMPLÉMENTS BERTOUA (AGENCES, HÔTELS & ÉTABLISSEMENTS) ---
    "planète voyages bertoua (carrefour face-à-face)": { lat: 4.5760, lon: 13.6850, axe: true },
    "hôtel pentagone (bertoua)": { lat: 4.5792, lon: 13.6768, axe: true },
    "hôtel floberna (derrière l'ancien hôpital régional - bertoua)": { lat: 4.5702, lon: 13.6992, axe: true },
    "institut supérieur d'agronomie (isa - nkolbikon i bertoua)": { lat: 4.5755, lon: 13.6642, axe: true },
    "cetic de bonis (quartier bonis - bertoua)": { lat: 4.5655, lon: 13.6520, axe: true },
    "lycée technique de bertoua kano": { lat: 4.5842, lon: 13.6818, axe: true }
  }
};


