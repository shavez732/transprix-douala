// Classification commune avec villes.html : lecture des rubriques des bases locales.
const GROUPS = [
  [/ÉCOLES|COLLÈGES|LYCÉES|UNIVERSITÉS|ENSEIGNEMENT|FORMATION|ÉTABLISSEMENTS SCOLAIRES/i,"Éducation et formation","🎓"],
  [/SANTÉ|HÔPITAUX|CLINIQUES|PHARMACIES|MÉDICO-SOCIAUX/i,"Santé","🏥"],
  [/MARCHÉS|COMMERCES|SUPERMARCHÉS|ESPACES COMMERCIAUX/i,"Commerce et marchés","🛍️"],
  [/STATIONS-SERVICE|CARBURANT|ÉNERGÉTIQUES|ÉLECTRICITÉ|INFRASTRUCTURES TECHNIQUES/i,"Énergie et carburant","⛽"],
  [/TRANSPORT|AGENCES DE VOYAGE|GARES|ROUTES|RUES|AVENUES|BOULEVARDS|PONTS|CARREFOURS|AXES DE CIRCULATION/i,"Transport et mobilité","🚌"],
  [/ADMINISTRATIONS|DIPLOMATIE|SERVICES PUBLICS|INSTITUTIONS|JUSTICE|JUDICIAIRES/i,"Administration et services publics","🏛️"],
  [/EAU ET ASSAINISSEMENT|COURS D.?EAU|RIVIÈRES|PLANS D.?EAU|HYDRAULIQUES/i,"Eau et environnement","💧"],
  [/ZONES INDUSTRIELLES|USINES|ATELIERS|INDUSTRIES|SITES DE PRODUCTION/i,"Industrie et artisanat","🏭"],
  [/RESTAURANTS|RESTAURATION|BARS|CAFÉS|HÔTELS|HÉBERGEMENTS|AUBERGES|MOTELS|RÉSIDENCES/i,"Restauration et hébergement","🍽️"],
  [/CULTURE|BIBLIOTHÈQUES|CINÉMAS|PATRIMOINE|MONUMENTS|SITES HISTORIQUES|TOURISTIQUES/i,"Culture et tourisme","🏛️"],
  [/LIEUX DE CULTE|ÉDIFICES RELIGIEUX|ÉTABLISSEMENTS RELIGIEUX/i,"Lieux de culte","🕌"],
  [/QUARTIERS|VILLAGES|LOCALITÉS|SECTEURS HABITÉS|SECTEURS/i,"Quartiers et secteurs","📍"],
  [/LOISIRS|SPORTS|JARDINS|PARCS|MONTAGNES|SOMMETS|RELIEFS NATURELS/i,"Loisirs et espaces naturels","🌳"],
  [/SÉCURITÉ|POLICE|GENDARMERIE|SECOURS|DÉFENSE CIVILE|CIMETIÈRES|FUNÉRAIRES/i,"Sécurité et services spécialisés","🛡️"],
  [/ENTREPRISES|SIÈGES|ORGANISMES|BANQUES|FINANCES|TÉLÉCOMMUNICATIONS|COMMUNICATION|SERVICES NUMÉRIQUES|SERVICES PROFESSIONNELS/i,"Entreprises et services","🏢"],
  [/CENTRES COMMUNAUTAIRES|ÉQUIPEMENTS COLLECTIFS|AUTRES SERVICES|ÉQUIPEMENTS DE PROXIMITÉ/i,"Services de proximité","🤝"]
];


const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
function parseCityFile(rawText,config) {
  const lines = rawText.split(/\r?\n/);

  const start = lines.findIndex(line =>
    /^\s*lieux\s*:\s*\{/.test(line)
  );

  if (start < 0) {
    throw new Error("La rubrique lieux: { est introuvable.");
  }

  const sections = [];
  let current = null;

  for (let i=start+1;i<lines.length;i++) {
    const line = lines[i];

    if (/^\s*\}\s*,?\s*$/.test(line)) break;

    const heading = line.match(
      /^\s*\/\/\s*---\s*(.*?)\s*\(\d+\s+lieux?\)\s*---/i
    );

    if (heading) {
      current = {title:heading[1].trim(),places:[]};
      sections.push(current);
      continue;
    }

    if (!current) {
      current = {title:"Autres lieux",places:[]};
      sections.push(current);
    }

    const item = line.match(
      /^\s*"((?:\\.|[^"])*)"\s*:\s*\{\s*(?:"lat"|lat)\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*(?:"lon"|lon)\s*:\s*(-?\d+(?:\.\d+)?)/
    );

    if (item) {
      let name = item[1];

      try {
        name = JSON.parse('"' + name + '"');
      } catch(e) {
        name = name.replace(/\\"/g,'"');
      }

      current.places.push({
        name:name,
        lat:Number(item[2]),
        lon:Number(item[3])
      });
    }
  }

  const classifications = config.classificationEntreprises || {};
  const classificationIndex = new Map();

  for (const [name, value] of Object.entries(classifications)) {
    const key = normalize(name);
    if (!classificationIndex.has(key)) classificationIndex.set(key, value);
  }

  // Les rubriques du fichier brut ne servent qu'à retrouver le classement.
  // Les noms et coordonnées proviennent exclusivement de config.lieux.
  const sectionByName = new Map();

  for (const section of sections) {
    for (const place of section.places) {
      if (!sectionByName.has(place.name)) {
        sectionByName.set(place.name, section.title);
      }
    }
  }

  const result = [];

  for (const [name, coords] of Object.entries(config.lieux || {})) {
    const key = normalize(name);
    const sectionTitle = sectionByName.get(name) || "Autres lieux";
    const classification = classificationIndex.get(key);
    const place = {
      name,
      lat: Number(coords?.lat),
      lon: Number(coords?.lon)
    };

    if (classification?.categorie && classification.categorie !== "À vérifier") {
      result.push({
        ...place,
        category: normaliserCategorieTransPrix(classification.categorie),
        subcategory: normaliserSousCategorieTransPrix(classification.sousCategorie || sectionTitle),
        icon: "🏢"
      });
    } else {
      const group = GROUPS.find(g => g[0].test(sectionTitle));
      result.push({
        ...place,
        category: normaliserCategorieTransPrix(group ? group[1] : sectionTitle),
        subcategory: normaliserSousCategorieTransPrix(sectionTitle),
        icon: group ? group[2] : "📌"
      });
    }
  }

  return result;
}

/* Harmonisation des rubriques : libellés cohérents entre villes, sans supprimer les sous-rubriques utiles. */
function normaliserCategorieTransPrix(nom) {
  const n=String(nom||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  if(/education|recherche|formation|scolaire|enseignement/.test(n)) return "Éducation, recherche et formation";
  if(/sante|sanitaire|medical|hopital|clinique/.test(n)) return "Santé et action sanitaire";
  if(/transport|voyage|logistique|mobilite/.test(n)) return "Transport, voyages et logistique";
  if(/commerce|distribution|marches/.test(n)) return "Commerce et marchés";
  if(/administration|institution|organisme public|service public|mairie|prefecture/.test(n)) return "Administration, institutions et organismes publics";
  if(/energie|eau|environnement|assainissement/.test(n)) return "Énergie, eau et environnement";
  if(/industrie|btp|artisanat|production/.test(n)) return "Industrie, BTP et artisanat";
  if(/restauration|hotellerie|hebergement|vie nocturne/.test(n)) return "Tourisme, hôtellerie et restauration";
  if(/medias|culture|patrimoine|communication/.test(n)) return "Médias, culture et communication";
  if(/loisir|sport|espace vert/.test(n)) return "Loisirs, sport et espaces verts";
  if(/tourisme/.test(n)) return "Tourisme, hôtellerie et restauration";
  if(/telecommunication|numerique|services postaux/.test(n)) return "Télécommunications et numérique";
  if(/ong|cooperation|developpement|association/.test(n)) return "ONG, coopération et développement";
  if(/banque|finance|assurance|microfinance/.test(n)) return "Banque, finance et assurance";
  if(/lieux de culte|religion|religieux/.test(n)) return "Religion et lieux de culte";
  if(/quartier|secteur|village|localite/.test(n)) return "Quartiers et secteurs";
  if(/nature/.test(n)) return "Loisirs, sport et espaces verts";
  if(/securite|police|gendarmerie|justice/.test(n)) return "Sécurité et justice";
  if(/funeraire|cimetiere|lieux de memoire/.test(n)) return "Services funéraires et lieux de mémoire";
  return String(nom||"Autres lieux").trim();
}
function normaliserSousCategorieTransPrix(nom) {
  const n=String(nom||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  if(/autres services|equipements de proximite/.test(n)) return "Services et équipements de proximité";
  if(/routes?, rues?|infrastructures de transport|ouvrages routiers/.test(n)) return "Routes et infrastructures routières";
  if(/agences? de voyages?|agences? de voyage|services aux voyageurs/.test(n)) return "Agences de voyages et services aux voyageurs";
  if(/marches?, commerces?|commerce general|espaces commerciaux/.test(n)) return "Marchés et espaces commerciaux";
  if(/restaurants?|bars?|cafes?|restauration/.test(n)) return "Restaurants, bars et cafés";
  if(/stations.service|distribution de carburant|produits petroliers/.test(n)) return "Stations-service et distribution de carburant";
  if(/hotels?|auberges?|hebergements?/.test(n)) return "Hôtels et hébergements";
  if(/eglises?|mosquees?|communautes religieuses|etablissements religieux/.test(n)) return "Églises, mosquées et lieux de culte";
  if(/quartiers?|villages?|localites|reperes territoriaux/.test(n)) return "Quartiers, villages et localités";
  if(/banques?|microfinance|credit et services de paiement/.test(n)) return "Banques, microfinance et services financiers";
  return String(nom||"").trim();
}

/* Harmonisation visuelle des catégories : icônes cohérentes entre villes. */
function iconeCategorieTransPrix(nom) {
  const n=String(nom||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const regles=[
    [/sante|hopital|clinique|pharmacie|medical|laboratoire/ ,"🏥"],
    [/educ|ecole|college|lycee|universit|formation|scolaire/,"🎓"],
    [/transport|mobilite|gare|station|route|axe|pont|carrefour/,"🚌"],
    [/administr|service public|institution|justice|mairie|prefecture/,"🏛️"],
    [/commerce|marche|boutique|supermarche|magasin/,"🛍️"],
    [/hotel|hebergement|restaurant|restauration|cafe|bar|auberge/,"🍽️"],
    [/energie|carburant|station service|electricite|gaz/,"⛽"],
    [/industrie|artisan|usine|production|atelier/,"🏭"],
    [/culture|tourisme|cinema|bibliotheque|monument|patrimoine/,"🎭"],
    [/culte|eglise|mosquee|religieux|paroisse|temple/,"🕌"],
    [/quartier|secteur|village|localite|zone habitee/,"📍"],
    [/loisir|sport|parc|jardin|nature|foret|montagne/,"🌳"],
    [/securite|police|gendarmerie|secours|defense/,"🛡️"],
    [/entreprise|banque|finance|telecom|numerique|professionnel/,"🏢"],
    [/eau|environnement|riviere|assainissement|hydraulique/,"💧"],
    [/social|communaute|proximite|collectif|entraide/,"🤝"]
  ];
  const found=regles.find(([rx])=>rx.test(n));
  return found?found[1]:"📌";
}


export { parseCityFile, normaliserCategorieTransPrix, normaliserSousCategorieTransPrix };
