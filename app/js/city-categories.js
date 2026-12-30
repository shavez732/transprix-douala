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

function classifyPlaceName(name){
 const n=normalize(name);
 const rules=[
  [/\b(ecole|college|lycee|universite|academie|campus|formation|maternelle|primaire)\b/,"Éducation, recherche et formation","Établissements d’enseignement","🎓"],
  [/\b(hopital|hopital|clinique|pharmacie|centre medical|cabinet medical|laboratoire|dispensaire|sante|medical)\b/,"Santé et action sanitaire","Soins et établissements de santé","🏥"],
  [/\b(banque|microfinance|credit|assurance|finance|western union|moneygram|orange money)\b/,"Banque, finance et assurance","Banques et services financiers","🏦"],
  [/\b(station service|total(?:energies)?|tradex|petro|oil|carburant|mrs)\b/,"Énergie, eau et environnement","Stations-service et distribution de carburant","⛽"],
  [/\b(marche|supermarche|supermarket|boutique|magasin|shopping|mall|centre commercial)\b/,"Commerce et marchés","Commerces et espaces commerciaux","🛍️"],
  [/\b(consulat|ambassade|mairie|prefecture|sous-prefecture|commissariat|gendarmerie|tribunal|ministere|delegation|administration)\b/,"Administration, institutions et organismes publics","Administrations, diplomatie et services publics","🏛️"],
  [/\b(eglise|paroisse|mosquee|mosque|temple|chapelle|cathedrale)\b/,"Religion et lieux de culte","Édifices et communautés religieuses","🕌"],
  [/\b(hotel|auberge|residence|motel|restaurant|snack|bar|cafe)\b/,"Tourisme, hôtellerie et restauration","Hôtels et restauration","🍽️"],
  [/\b(garage|atelier|usine|industrie|entrepot|zone industrielle|menuiserie|soudure)\b/,"Industrie, BTP et artisanat","Ateliers et sites de production","🏭"],
  [/\b(stade|terrain de sport|gymnase|complexe sportif|parc|jardin|loisir)\b/,"Loisirs, sport et espaces verts","Sports et espaces de loisirs","⚽"],
  [/\b(agence de voyage|gare|voyage|transport|terminal|station de bus)\b/,"Transport, voyages et logistique","Transport et services aux voyageurs","🚌"],
  [/\b(ong|association|fondation|organisation|cooperative)\b/,"ONG, coopération et développement","Associations et organisations","🤝"],
  [/\b(telecom|orange|mtn|cameroon telecommunications|boutique mobile|phone)\b/,"Télécommunications et numérique","Téléphonie et services numériques","📱"]
 ];
 return rules.find(([rx])=>rx.test(n))||null;
}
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
      /^\s*"((?:\\.|[^"])*)"\s*:\s*\{\s*lat\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*lon\s*:\s*(-?\d+(?:\.\d+)?)/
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
        lon:Number(item[3]),
        latRaw:item[2],
        lonRaw:item[3]
      });
    }
  }

  const classifications = config.classificationEntreprises || {};
  // Le classique normalise les noms en minuscules sans supprimer les accents.
  // En cas de doublon, la dernière définition remplace la précédente, comme
  // dans getLieuxActifs() (affectation successive dans un objet JavaScript).
  const resultByName = new Map();
  // Index once, retaining the first normalized match as in the former find().
  const classificationIndex = new Map();
  for (const [name, value] of Object.entries(classifications)) {
    const key = normalize(name);
    if (!classificationIndex.has(key)) classificationIndex.set(key, value);
  }

  for (const section of sections) {
    for (const place of section.places) {
      const key = String(place.name).trim().toLowerCase();

      const classification = classificationIndex.get(key);
      const nameClass = classifyPlaceName(place.name);
      const group = GROUPS.find(g => g[0].test(section.title));
      // Les indices explicites du nom (ex. collège, banque, hôpital) évitent
      // qu'un lieu soit classé dans une rubrique voisine mal renseignée.
      // Les classifications nominatives du fichier restent prioritaires pour
      // les noms ambigus ; la rubrique commentée sert ensuite de contexte.
      let category,subcategory,icon;
      if(nameClass){[category,subcategory,icon]=nameClass;}
      else if(classification && classification.categorie && !/à vérifier|inconnu/i.test(classification.categorie)){
        category=classification.categorie;
        subcategory=classification.sousCategorie||section.title;
        icon=iconeCategorieTransPrix(category+" "+subcategory);
      }else if(group){category=group[1];subcategory=section.title;icon=group[2];}
      else{
        category="Autres lieux";
        subcategory="Catégorie non déterminée";
        icon="📍";
      }
      resultByName.delete(key);
      resultByName.set(key,{
        ...place,
        category:normaliserCategorieTransPrix(category),
        subcategory:normaliserSousCategorieTransPrix(subcategory),
        icon:icon||iconeCategorieTransPrix(category)
      });
    }
  }

  return Array.from(resultByName.values());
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
