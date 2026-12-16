var configYaounde = {
    nom: "Yaoundé",
    urlCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTNMWnexeXBuXSxmOufonP_iXi2jEqhVvWNxjQrlscQJT55TfgyqpwAMJbxDXw_GbKAIRtCWZV__Tcn/pub?output=csv",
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
        // Classement provisoire des 390 entrées ; les 10 cas À vérifier sont explicitement signalés.
        "brasseries du cameroun": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Industrie agroalimentaire et boissons", statut: "Classé provisoire" },
        "camair-co": { categorie: "Transport, voyages et logistique", sousCategorie: "Transport aérien et compagnies aériennes", statut: "Classé provisoire" },
        "hysacam": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "1 task 1 job": { categorie: "Services professionnels et conseil", sousCategorie: "Emploi, recrutement et insertion professionnelle", statut: "Classé provisoire" },
        "3g": { categorie: "À vérifier", sousCategorie: "Identité ou activité exacte non établie", statut: "À vérifier" },
        "\"ad consultant( assistance comptable, calcul des tva)\"": { categorie: "Services professionnels et conseil", sousCategorie: "Comptabilité, fiscalité et gestion", statut: "Classé provisoire" },
        "\"association d'etudiants, campus presse\"": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "\"mtn, agence ngousso\"": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "\"programme conjoint - minsante, aids\" (site 1)": { categorie: "Santé et action sanitaire", sousCategorie: "Santé publique, prévention et santé communautaire", statut: "Classé provisoire" },
        "\"société coopérative des femmes enragées dans la transformation, distribution et services\"": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "\"tracopres sarl import-export (tp, commerce générale, énergie solaire )\"": { categorie: "Énergie, eau et environnement", sousCategorie: "Production, distribution et équipements énergétiques", statut: "Classé provisoire" },
        "acassad": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "acibadem": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "action contre la faim (site 1)": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "action contre la faim (site 2)": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "aer": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "afoup": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Agrobusiness et accompagnement des entreprises agricoles", statut: "Classé provisoire" },
        "africa tech solar": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "african developement foundation": { categorie: "ONG, coopération et développement", sousCategorie: "Fondations et œuvres sociales", statut: "Classé provisoire" },
        "african initiative for relief & development (aird)": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "afroleadership": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "agence camerounaise des eaux (cde)": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "agence cde tzinga": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "agence humanitaire africaine": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "agence immobilière": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "agence immobilière dynamique sarl": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "agence intergouvernementale panafricaine": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Services administratifs, agences et établissements publics", statut: "Classé provisoire" },
        "agence italienne pour la cooperation au developpement (aics)": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "agro pme": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Incubation et accompagnement des entreprises agricoles", statut: "Classé provisoire" },
        "aha cameroon (site 1)": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "airfrance eurovoyage": { categorie: "Transport, voyages et logistique", sousCategorie: "Transport aérien et compagnies aériennes", statut: "Classé provisoire" },
        "ajedes": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "altechs engineering": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "ampack emballage": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Emballage et conditionnement", statut: "Classé provisoire" },
        "anaproc internationale": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "apoce company ltd": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "aqua services": { categorie: "À vérifier", sousCategorie: "Identité ou activité exacte non établie", statut: "À vérifier" },
        "arab constructors cameroons ltd": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "arescam": { categorie: "Énergie, eau et environnement", sousCategorie: "Forages, traitement et distribution d’eau", statut: "Classé provisoire" },
        "arsofed": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "ascoma cameron": { categorie: "Banque, finance et assurance", sousCategorie: "Assurance, courtage et conseil en assurance", statut: "Classé provisoire" },
        "asky- ethiopian": { categorie: "Transport, voyages et logistique", sousCategorie: "Transport aérien et compagnies aériennes", statut: "Classé provisoire" },
        "association camerounaise pour l'evaluation environnementale": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "association camerounaise pour le marketing social": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "association de la jeunesse camerounaise pour le développement": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "association de la sainte face de jésus au cameroun": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "association des personnes handicapées et lepreux blanchis du cameroun": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "association nationale des etablissement de microfinances du cameroun": { categorie: "Banque, finance et assurance", sousCategorie: "Représentation professionnelle de la microfinance", statut: "Classé provisoire" },
        "association pour le développement local": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "association santé pour enfants scolarisés": { categorie: "Santé et action sanitaire", sousCategorie: "Santé publique, prévention et santé communautaire", statut: "Classé provisoire" },
        "aura": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "aura cameroun - siège social": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "autorite du bassin du niger": { categorie: "Énergie, eau et environnement", sousCategorie: "Gestion transfrontalière des ressources en eau", statut: "Classé provisoire" },
        "avenue info": { categorie: "Télécommunications et numérique", sousCategorie: "Collecte, traitement et commercialisation de données", statut: "Classé provisoire" },
        "avenue-info": { categorie: "Télécommunications et numérique", sousCategorie: "Collecte, traitement et commercialisation de données", statut: "Classé provisoire" },
        "balaji": { categorie: "Transport, voyages et logistique", sousCategorie: "Services touristiques et hôtellerie", statut: "Classé provisoire" },
        "banque mondiale": { categorie: "Banque, finance et assurance", sousCategorie: "Banques, crédit et financement", statut: "Classé provisoire" },
        "bejon immo": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "belgocam.sa": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "bercotech (site 1)": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "bercotech (site 2)": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "bertrand telecom": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "bet la bande passante": { categorie: "À vérifier", sousCategorie: "Identité ou activité exacte non établie", statut: "À vérifier" },
        "bethanie viacam [entreprises, sièges et organismes]": { categorie: "Santé et action sociale", sousCategorie: "Accueil et accompagnement des personnes âgées", statut: "Classé provisoire" },
        "bijouterie chez maguette": { categorie: "Commerce et distribution", sousCategorie: "Bijouterie et joaillerie", statut: "Classé provisoire" },
        "bijouterie dubaï": { categorie: "Commerce et distribution", sousCategorie: "Bijouterie et joaillerie", statut: "Classé provisoire" },
        "bijouterie elegance": { categorie: "Commerce et distribution", sousCategorie: "Bijouterie et joaillerie", statut: "Classé provisoire" },
        "bijouterie les alliances": { categorie: "Commerce et distribution", sousCategorie: "Bijouterie et joaillerie", statut: "Classé provisoire" },
        "bijouterie samba": { categorie: "Commerce et distribution", sousCategorie: "Bijouterie et joaillerie", statut: "Classé provisoire" },
        "bijouterie touba bebel": { categorie: "Commerce et distribution", sousCategorie: "Bijouterie et joaillerie", statut: "Classé provisoire" },
        "bijouterie wadane": { categorie: "Commerce et distribution", sousCategorie: "Bijouterie et joaillerie", statut: "Classé provisoire" },
        "bk informatique": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "bloosat": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "bng sarl": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Bâtiments et travaux publics", statut: "Classé provisoire" },
        "bohen &co": { categorie: "Services professionnels et conseil", sousCategorie: "Gardiennage, sécurité privée et surveillance", statut: "Classé provisoire" },
        "bolloré": { categorie: "Transport, voyages et logistique", sousCategorie: "Logistique, transit et entreposage", statut: "Classé provisoire" },
        "british american tobaco company": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "builders in surance group sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "bureau d'étude et de negoce la satisfaction": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "bureau de poste": { categorie: "Transport, voyages et logistique", sousCategorie: "Services postaux", statut: "Classé provisoire" },
        "bureau de renseignement d'issba": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "bureau unicef": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "business center": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "c&k mining incorporation cameroon": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Mines, carrières et matériaux", statut: "Classé provisoire" },
        "c.i.b.k": { categorie: "À vérifier", sousCategorie: "Identité ou activité exacte non établie", statut: "À vérifier" },
        "cabecomb sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil juridique et fiscal", statut: "Classé provisoire" },
        "cabinet exacoges": { categorie: "Services professionnels et conseil", sousCategorie: "Services juridiques et professions réglementées", statut: "Classé provisoire" },
        "cabinet hosni": { categorie: "Services professionnels et conseil", sousCategorie: "Services juridiques et professions réglementées", statut: "Classé provisoire" },
        "cameroon engineering sa": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "cameroon national association for family welfare": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "cameroon roots and tuber engineering": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "cameroun entreprise développement": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "cameroun sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "camtel": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "camtel - direction entreprise": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "camtel agence commerciale de ngousso": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "camtel biyem assi": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "camtel zamengoué": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "camwater mvog-ada": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "canal +": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "canal 2": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "canal shopping international sarl": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "canal+": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "caon-fed cooperation cameroun-ue": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "caserne mbankomo": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "catholic relief services": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "cde agence etoudi": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "cec prom mature": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "cellule d'appui à la maîtrise de l'ouvrage": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Services administratifs, agences et établissements publics", statut: "Classé provisoire" },
        "centre de coopération internationale en recherche agronomique pour le développement": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Agriculture, agro-industrie et développement des filières", statut: "Classé provisoire" },
        "centre des services eser": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "centre international de la recherche de de documentation sur les traditions et les langues africaines": { categorie: "Éducation, recherche et formation", sousCategorie: "Recherche scientifique, agronomique et forestière", statut: "Classé provisoire" },
        "centre pour l'environnement et le développement": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "centre pour les droits de l'homme et la démocratie en afrique centrale": { categorie: "ONG, coopération et développement", sousCategorie: "Gouvernance, droits humains et vie civique", statut: "Classé provisoire" },
        "centre technique de la foret communale": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "china harbour engineering": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "cifor-icraf": { categorie: "Éducation, recherche et formation", sousCategorie: "Recherche scientifique, agronomique et forestière", statut: "Classé provisoire" },
        "city trust credit ford s.a": { categorie: "Banque, finance et assurance", sousCategorie: "Banques, crédit et financement", statut: "Classé provisoire" },
        "comité international de la croix- rouge": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "commission des forets d'afrique centrale": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "community agricultural development cad cameroon": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Agriculture, agro-industrie et développement des filières", statut: "Classé provisoire" },
        "conféderation nationale des artisants du cameroun": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "conférence panafricaine coopérative": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "congo basin institute": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "cooperative for substainable development of edible mushrooms(coopdem-ca)": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Production agricole et filière des champignons", statut: "Classé provisoire" },
        "coopération cameroun fida": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "coopérative agropastorale": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Agriculture, agro-industrie et développement des filières", statut: "Classé provisoire" },
        "crtv (site 2)": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "crédit mutuel communautaire": { categorie: "Banque, finance et assurance", sousCategorie: "Banques, crédit et financement", statut: "Classé provisoire" },
        "danish refugee council cameroon": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "denis télécom": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "direction des affaires sociales culturelles et sportives de la ville de yaoundé": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Services administratifs, agences et établissements publics", statut: "Classé provisoire" },
        "direction générale des impôts - centre régionale des impôts du centre 1": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Services administratifs, agences et établissements publics", statut: "Classé provisoire" },
        "direction générale trésor et de la coopération financière et monétaire": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "djini voyages": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "dmh": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Topographie, géomatique et équipements géospatiaux", statut: "Classé provisoire" },
        "donewell association of women entrepreneurs & youth empowerment": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "drc embassey for visa": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "dubaï internationale services": { categorie: "Services professionnels et conseil", sousCategorie: "Recrutement, formation et accompagnement commercial", statut: "Classé provisoire" },
        "earthworm": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "ecole national superieur polytechnique": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "ecss sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "edelth": { categorie: "À vérifier", sousCategorie: "Identité ou activité exacte non établie", statut: "À vérifier" },
        "efficiency travel agency": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "el panza": { categorie: "Transport, voyages et logistique", sousCategorie: "Hôtellerie et tourisme", statut: "Classé provisoire" },
        "emida international": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "emma services": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "eneo (site 1)": { categorie: "Énergie, eau et environnement", sousCategorie: "Production, distribution et équipements énergétiques", statut: "Classé provisoire" },
        "eneo (site 2)": { categorie: "Énergie, eau et environnement", sousCategorie: "Production, distribution et équipements énergétiques", statut: "Classé provisoire" },
        "eneo - espace client centre": { categorie: "Énergie, eau et environnement", sousCategorie: "Production, distribution et équipements énergétiques", statut: "Classé provisoire" },
        "entrepôt ficr": { categorie: "Transport, voyages et logistique", sousCategorie: "Logistique, transit et entreposage", statut: "Classé provisoire" },
        "ere développement": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "estrellas travel agency": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "ets accessoires et tôles du cameroun": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Matériaux, métallurgie et équipements", statut: "Classé provisoire" },
        "ets beed engineering": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "ets esso": { categorie: "Commerce et distribution", sousCategorie: "Produits pétroliers, lubrifiants et fournitures techniques", statut: "Classé provisoire" },
        "ets journal l'epervier": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "ets la fierté": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "ets le bâtisseur": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "ets le processeur": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "ets s.t.em travaux publics": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "ets t.t.b": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "ets vision plomberie": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Plomberie et installations techniques", statut: "Classé provisoire" },
        "ets yonkeu jean": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "ets. samuela & killian": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "everest pneumatic": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "evolving consulting": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "express union": { categorie: "Banque, finance et assurance", sousCategorie: "Transfert d’argent et services de paiement", statut: "Classé provisoire" },
        "extractive industries transparency initiative (eiti)": { categorie: "Banque, finance et assurance", sousCategorie: "Transparence des industries extractives et gouvernance", statut: "Classé provisoire" },
        "fabspace": { categorie: "Éducation, recherche et formation", sousCategorie: "Innovation, fabrication numérique et formation technologique", statut: "Classé provisoire" },
        "fally lands sarl": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "falone télécom": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "ferme avicole de benebalot": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Élevage et productions animales", statut: "Classé provisoire" },
        "first business and travel service": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "fne mvolye": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Emploi, insertion et accompagnement professionnel", statut: "Classé provisoire" },
        "fokou soa": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Agriculture, agro-industrie et développement des filières", statut: "Classé provisoire" },
        "fondation addy russel": { categorie: "ONG, coopération et développement", sousCategorie: "Fondations et œuvres sociales", statut: "Classé provisoire" },
        "fondation medicale frantz fanon": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "fondation paul ango ele de géopolitique en afrique centrale": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "fondation pour l'environnement et le le développement au cameroun": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "fonds des nations unies pour l'enfance": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "fonds des nations unies pour la population (unfpa)": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "forest governance facility": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "foundation bandjoun": { categorie: "ONG, coopération et développement", sousCategorie: "Fondations et œuvres sociales", statut: "Classé provisoire" },
        "futura sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "fédération de la croix rouge": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "g.e.ge.p s.c.i.": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "genie construction btp": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "geomatic strategy": { categorie: "Services professionnels et conseil", sousCategorie: "Géomatique, topographie et études techniques", statut: "Classé provisoire" },
        "gic bio & sante": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "gifted mom": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "giz bureau régional": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "giz profe": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "global business and travel services": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "global development consulting": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "global fund rund 9 malaria projet": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "global water partnership central africa": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "gravité consulting": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "group queen k ines": { categorie: "ONG, coopération et développement", sousCategorie: "Associations et initiatives communautaires", statut: "Classé provisoire" },
        "groupe anecdote": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "groupe certidake btp": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "groupe europe-afrique": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "groupe kim": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "haut comissaria aux réfugiés": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "haut commissariat des nations unies pour les refugiés": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "helen keller international": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "henri direction régionale": { categorie: "À vérifier", sousCategorie: "Identité ou activité exacte non établie", statut: "À vérifier" },
        "iccsoft": { categorie: "Télécommunications et numérique", sousCategorie: "Solutions informatiques et numériques", statut: "Classé provisoire" },
        "icône travel": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "im buster": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "imo conseil": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "inso": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "installation de panneaux solaires": { categorie: "Énergie, eau et environnement", sousCategorie: "Production, distribution et équipements énergétiques", statut: "Classé provisoire" },
        "institut de la francophonie pour la gouvernance universitaire": { categorie: "Éducation, recherche et formation", sousCategorie: "Gouvernance universitaire et coopération académique", statut: "Classé provisoire" },
        "institut de recherche pour le développement": { categorie: "Éducation, recherche et formation", sousCategorie: "Recherche scientifique, agronomique et forestière", statut: "Classé provisoire" },
        "institut de recherches médicales et d'etudes des plantes médicinales": { categorie: "Santé et action sanitaire", sousCategorie: "Recherche médicale et pharmacopée traditionnelle", statut: "Classé provisoire" },
        "institut panafricain de developpement": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "institut régionale de coopération developpement alsace": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "institut superieur de formation aux metiers des télécommunocation": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "international medical corps": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "international protection &service": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "international travel agency": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "irad": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Recherche agronomique", statut: "Classé provisoire" },
        "islamic help": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "istanbul mobilier": { categorie: "Commerce et distribution", sousCategorie: "Mobilier et ameublement", statut: "Classé provisoire" },
        "itkola": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Incubation et accompagnement en agribusiness", statut: "Classé provisoire" },
        "jeunesse volontaire des nations unies pour la protection des droits de l'homme": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "jmn": { categorie: "Services professionnels et conseil", sousCategorie: "Études environnementales, planification et développement durable", statut: "Classé provisoire" },
        "kema immobilier (vente et location des immeubles )": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "kemma immobilier": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "khpc kikot-mbebe hydropower company": { categorie: "Énergie, eau et environnement", sousCategorie: "Production, distribution et équipements énergétiques", statut: "Classé provisoire" },
        "le phénix sarl": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "lead cameroun": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "les carrières du camer e2mr africa consulting": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Mines, carrières et matériaux", statut: "Classé provisoire" },
        "lyseprod": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "maag btp": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "maison de l'eau": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "maison de la radio crtv": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "maison de nazareth": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "maison des peintures delta": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Peinture, étanchéité et revêtements", statut: "Classé provisoire" },
        "margic fm": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "matiere travaux publics": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "medicalex sarl": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "mk gorgeous events ( full service design and coordination )": { categorie: "Services professionnels et conseil", sousCategorie: "Événementiel, conception et organisation", statut: "Classé provisoire" },
        "ml consulting group": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "mpabat btp": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "mtn cameroun": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "multiprest immigration": { categorie: "Transport, voyages et logistique", sousCategorie: "Assistance aux démarches migratoires et visas", statut: "Classé provisoire" },
        "médecins sans frontières cameroun": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "médécins sans frontières": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "méga plus": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "métalux": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Matériaux, métallurgie et équipements", statut: "Classé provisoire" },
        "n.f.e multiservices": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "nextel": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "nextel shop": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "nexttel - direction": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "nigeria union secretariat center": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Services administratifs, agences et établissements publics", statut: "Classé provisoire" },
        "notaire": { categorie: "Services professionnels et conseil", sousCategorie: "Services juridiques et professions réglementées", statut: "Classé provisoire" },
        "noupa ceramics sarl": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Matériaux, métallurgie et équipements", statut: "Classé provisoire" },
        "nouveau droit de l'homme cameroun": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "office": { categorie: "Commerce et distribution", sousCategorie: "Vente de matériel et consommables informatiques, maintenance informatique", statut: "Classé provisoire" },
        "omaf": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "oméga travel agency": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "ong adur": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "ong mst coalition": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "ong pessaf programme eau potable et soin de santé sans frontière": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "openstreetmap cameroun (site 1)": { categorie: "Télécommunications et numérique", sousCategorie: "Cartographie collaborative et données géographiques", statut: "Classé provisoire" },
        "openstreetmap cameroun (site 2)": { categorie: "Télécommunications et numérique", sousCategorie: "Cartographie collaborative et données géographiques", statut: "Classé provisoire" },
        "orange (site 1)": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "orange (site 2)": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "orange (site 3)": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "organisation africaine de la propriété intellectuelle": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "organisation des nations unies": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "organisation des nations unies pour le développement industriel": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "organisation international de l'alimentation": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "organisation international des migrations": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "organisation internationale du travail": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "organisation mondiale de la santé": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "pcfc": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Poste de contrôle forestier et de chasse", statut: "Classé provisoire" },
        "pevrecam": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Peinture, étanchéité, vitrerie et revêtements", statut: "Classé provisoire" },
        "pgs corpo sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "pgs corpo sarl ydé": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "plan international cameroon": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "point orange": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "ppdmvcc": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Développement des filières cacao et café", statut: "Classé provisoire" },
        "première urgence internationale": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "press no & sw": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "pridegames": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "programme alimentaire mondial": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "programme alimentaire mondiale": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "programme des nation unis pour le développement": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "projet de développement de l'élevage prodel": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Élevage et productions animales", statut: "Classé provisoire" },
        "publicom": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "queen's service": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "radio bonne nouvelle": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "rainbow": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "rainbow environment consult": { categorie: "Services professionnels et conseil", sousCategorie: "Études d’impact, audits et expertise environnementale", statut: "Classé provisoire" },
        "rdpc": { categorie: "ONG, coopération et développement", sousCategorie: "Gouvernance, droits humains et vie civique", statut: "Classé provisoire" },
        "reducing emission from deforestation and forest degradation": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "representation de la cemac au cameroun": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "river niger forage sarl": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "réseau africain de forets modèles": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "réseau camerounais des organisations des droits de l'homme( recodh)": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "réseau des institutions de formation forestière et environnementale d’afrique centrale": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "réseau profam": { categorie: "Énergie, eau et environnement", sousCategorie: "Approvisionnement, forage et gestion de l’eau", statut: "Classé provisoire" },
        "résilience sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "résistance construction sarl": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "safeblood for africa foundation": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "saild": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "satguru": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "schoolwanted": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "scimpose": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "seigneurie": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "senima company": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "service exchange": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "sesame standard service": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "shalom voyage": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "shivam travel vente des billets d'avion": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "sightsavers": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "sky high": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "smalto peinture bâtiments": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Peinture, étanchéité et revêtements", statut: "Classé provisoire" },
        "smeg-cmr": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "societe nationale d'investissement du cameroun": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "societe tkf technology sarl import export": { categorie: "Commerce et distribution", sousCategorie: "Import-export et commerce général", statut: "Classé provisoire" },
        "société adji holding ander co": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "société africaine de contrôle et de protection": { categorie: "Services professionnels et conseil", sousCategorie: "Gardiennage, sécurité privée et protection", statut: "Classé provisoire" },
        "société camerounaise d'equipement": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "société camerounaise des tôles et accessoire sarl": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Matériaux, métallurgie et équipements", statut: "Classé provisoire" },
        "société civil immobilier": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "société civile immobilière case": { categorie: "Immobilier et foncier", sousCategorie: "Promotion immobilière, gestion et transactions immobilières", statut: "Classé provisoire" },
        "société de développement de l'électricité": { categorie: "Énergie, eau et environnement", sousCategorie: "Production, distribution et équipements énergétiques", statut: "Classé provisoire" },
        "société des professionels du développement": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "société générale des peintures et de préconisations": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Peinture, étanchéité et revêtements", statut: "Classé provisoire" },
        "socmac sarl": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "socoder": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "socopramac": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "sodepa ( société de développement et d'exploitation des productions animales )": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Élevage et productions animales", statut: "Classé provisoire" },
        "sodiserv": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "soferco sarl": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "sogea satom": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "sogefi": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "solidarités international cameroun": { categorie: "ONG, coopération et développement", sousCategorie: "Coopération internationale et aide humanitaire", statut: "Classé provisoire" },
        "solomon tandeng muna fundation": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "soltec sarl": { categorie: "Industrie, BTP et artisanat", sousCategorie: "Construction, génie civil et travaux publics", statut: "Classé provisoire" },
        "sopecam": { categorie: "Médias, culture et communication", sousCategorie: "Radio, télévision, presse et communication", statut: "Classé provisoire" },
        "sos médecins cameroun": { categorie: "Santé et action sanitaire", sousCategorie: "Soins, services médicaux et santé spécialisée", statut: "Classé provisoire" },
        "sos village d'enfants cameroun": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "sotacodim": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "standard chartered": { categorie: "Banque, finance et assurance", sousCategorie: "Banques, crédit et financement", statut: "Classé provisoire" },
        "ste deelite yde": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "super goal": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "sécurité incendie": { categorie: "Services professionnels et conseil", sousCategorie: "Gardiennage, sécurité privée et protection", statut: "Classé provisoire" },
        "telecentre communautaire polyvalent": { categorie: "Administration, institutions et organismes publics", sousCategorie: "Services administratifs, agences et établissements publics", statut: "Classé provisoire" },
        "telephonique": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "ten hitect et dising": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "the african taste you'll remember": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "the tenure facility (cameroon)": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "toit du monde": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "total - direction régionale": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "toumbi safety": { categorie: "Services professionnels et conseil", sousCategorie: "Gardiennage, sécurité privée et protection", statut: "Classé provisoire" },
        "transparency international cameroon": { categorie: "ONG, coopération et développement", sousCategorie: "Gouvernance, droits humains et vie civique", statut: "Classé provisoire" },
        "trevo(bio life)": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "tsimi business center": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "un women": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "union internationale pour la concervation de la nature ( programme d'afrique centrale et occidentale)": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "united nations": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "unités de valeur chez white donald": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "univers sarl": { categorie: "Commerce et distribution", sousCategorie: "Commerce général, distribution et négoce", statut: "Classé provisoire" },
        "vero lubrifiants": { categorie: "Commerce et distribution", sousCategorie: "Produits pétroliers, lubrifiants et fournitures techniques", statut: "Classé provisoire" },
        "visas canada": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "vision finance": { categorie: "Banque, finance et assurance", sousCategorie: "Banques, crédit et financement", statut: "Classé provisoire" },
        "wagon de soutien social communautaire africain": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "waheguru": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "waheguru travels": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "wiicom": { categorie: "Télécommunications et numérique", sousCategorie: "Solutions informatiques et numériques", statut: "Classé provisoire" },
        "wildlife conservation society": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "willis tower waston": { categorie: "Banque, finance et assurance", sousCategorie: "Assurance, courtage et conseil en assurance", statut: "Classé provisoire" },
        "world agroferestery center": { categorie: "Agriculture et agroalimentaire", sousCategorie: "Agriculture, agro-industrie et développement des filières", statut: "Classé provisoire" },
        "world bank group (wbg)": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "world health organisation": { categorie: "ONG, coopération et développement", sousCategorie: "Organisations internationales et agences intergouvernementales", statut: "Classé provisoire" },
        "world ressources institute": { categorie: "Éducation, recherche et formation", sousCategorie: "Enseignement supérieur, formation et recherche", statut: "Classé provisoire" },
        "world tour agence sarl": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "world travel business and tourism agencye": { categorie: "Transport, voyages et logistique", sousCategorie: "Agences de voyages, tourisme et billetterie", statut: "Classé provisoire" },
        "world wide fund": { categorie: "Services professionnels et conseil", sousCategorie: "Prestations de services — activité précise à confirmer", statut: "Classé provisoire" },
        "wwf": { categorie: "Énergie, eau et environnement", sousCategorie: "Environnement, conservation et gestion des ressources naturelles", statut: "Classé provisoire" },
        "yoome mobile": { categorie: "Télécommunications et numérique", sousCategorie: "Opérateurs télécoms, téléphonie et accès internet", statut: "Classé provisoire" },
        "zoological society of london": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "zoological society of london cameroun (zsl)": { categorie: "ONG, coopération et développement", sousCategorie: "ONG, associations et organisations de développement", statut: "Classé provisoire" },
        "émergence services": { categorie: "Services professionnels et conseil", sousCategorie: "Conseil, expertise et services aux entreprises", statut: "Classé provisoire" },
        "étude maître pfouma mana leopoldine": { categorie: "Services professionnels et conseil", sousCategorie: "Services juridiques et professions réglementées", statut: "Classé provisoire" },
    },
    lieux: {
        // --- ÉCOLES PRIMAIRES ET SECONDAIRES (794 lieux) ---
        "\\\"centre éducatif meyon meyeme \\\"\\\" new look \\\"\\\"\\\"": { lat: 3.8762934, lon: 11.4833262 }, // OSM node/7163188692
        "\\\"college bethlehem le grand, nkomkana\\\"": { lat: 3.8840308, lon: 11.4929493 }, // OSM node/4172090204
        "\\\"osmond innovatory nursery, primary and secondary school\\\"": { lat: 3.8760369, lon: 11.4563494 }, // OSM node/7163230798
        "\\\"scienta, formation en informatique et managment\\\"": { lat: 3.9677094, lon: 11.5926842 }, // OSM node/2998038856
        "acepcam": { lat: 3.8584485, lon: 11.4812046 }, // OSM way/192839243
        "advec": { lat: 3.8414262, lon: 11.5450738 }, // OSM way/219956414
        "aiglons": { lat: 3.8496945, lon: 11.4706755 }, // OSM way/219665216
        "amasia block d": { lat: 3.8395703, lon: 11.5393773 }, // OSM way/193511244
        "amasia block e": { lat: 3.8393520, lon: 11.5382169 }, // OSM way/193503776
        "american school nkolbisson": { lat: 3.8797417, lon: 11.4581761 }, // OSM node/7163230795
        "amity international collège": { lat: 3.8933557, lon: 11.5097399 }, // OSM node/6339878100
        "angel michael bilingual college": { lat: 3.8730437, lon: 11.5467605 }, // OSM node/7172006242
        "anglo - saxon - bilingual elite school nyom": { lat: 3.9585850, lon: 11.5218213 }, // OSM way/219227289
        "anglo saxon college": { lat: 3.8935642, lon: 11.5441893 }, // OSM node/7172072779
        "annexe facultés lettres uy": { lat: 3.8561184, lon: 11.5032638 }, // OSM way/192853700
        "asdec": { lat: 3.8631145, lon: 11.5434553 }, // OSM way/192843227
        "asec": { lat: 3.9094117, lon: 11.5269587 }, // OSM relation/2907146
        "avetel": { lat: 3.8051634, lon: 11.5211770 }, // OSM way/193574180
        "ayungha collège bilingue polyvalent": { lat: 3.8859842, lon: 11.4887967 }, // OSM way/219833709
        "azimut (site 1)": { lat: 3.9344568, lon: 11.5815119 }, // OSM node/13288300621
        "azimut (site 2)": { lat: 3.9363275, lon: 11.5818736 }, // OSM node/13288300682
        "berceau des anges": { lat: 3.8458055, lon: 11.4860138 }, // OSM way/219833712
        "bethanie viacam [écoles primaires et secondaires]": { lat: 3.8957462, lon: 11.5683690 }, // OSM way/219988746
        "bibi bilingual school": { lat: 3.7913750, lon: 11.5223727 }, // OSM way/531835844
        "bista": { lat: 3.8886317, lon: 11.4524012 }, // OSM node/7163215779
        "bitame lucia college": { lat: 3.9231515, lon: 11.5948414 }, // OSM node/13288668501
        "bnps nightingale": { lat: 3.9068538, lon: 11.5635709 }, // OSM way/192018773
        "borax bilingual school": { lat: 3.8510121, lon: 11.5015030 }, // OSM node/5136314668
        "cadeff- formation": { lat: 3.9653906, lon: 11.5943686 }, // OSM node/13288300661
        "cameroon baptist convention secondary school": { lat: 3.8268925, lon: 11.5518016 }, // OSM relation/2934253
        "cameroon school of excellence": { lat: 3.8944915, lon: 11.5585286 }, // OSM way/219988751
        "cameroon school of excellent": { lat: 3.8944219, lon: 11.5579431 }, // OSM node/7174861540
        "canaan bsc": { lat: 3.8865669, lon: 11.4613040 }, // OSM way/192736509
        "catiba": { lat: 3.8856305, lon: 11.5504155 }, // OSM node/7174871425
        "cb mariane et paul": { lat: 3.9099037, lon: 11.5231664 }, // OSM way/192008889
        "cbc": { lat: 3.8490187, lon: 11.4830570 }, // OSM way/192865992
        "cbpl les chanterelles": { lat: 3.8851612, lon: 11.5609982 }, // OSM way/219988748
        "cbs la citadelle": { lat: 3.9065803, lon: 11.5682561 }, // OSM way/219988749
        "cefohrest": { lat: 3.8089871, lon: 11.5296351 }, // OSM way/193553857
        "cefti": { lat: 3.8602711, lon: 11.5308756 }, // OSM way/192841385
        "cemac issea": { lat: 3.8716286, lon: 11.5129249 }, // OSM node/6308029600
        "cento italiano": { lat: 3.8882001, lon: 11.5116133 }, // OSM node/6425954898
        "centre catholique universitaire": { lat: 3.8633554, lon: 11.5025407 }, // OSM node/5776915770
        "centre d'enseignement spécialisé des techniques d'analyses médicales": { lat: 3.8446197, lon: 11.5513750 }, // OSM way/192877228
        "centre d'enseignement technique et industriel féminin": { lat: 3.8614192, lon: 11.5074793 }, // OSM way/192839265
        "centre de formation professionnelle bilingue polyvalent soa": { lat: 3.9199897, lon: 11.5913541 }, // OSM node/13288668514
        "centre de formation professionnelle marie brigitte": { lat: 3.8895218, lon: 11.5897442 }, // OSM node/13282750180
        "centre de formation technique des armées": { lat: 3.8412096, lon: 11.5291760 }, // OSM way/219833716
        "centre educatif d'ekoudou bastos": { lat: 3.8945503, lon: 11.5111319 }, // OSM node/6339845083
        "centre educatif maffodong": { lat: 3.9198950, lon: 11.5338942 }, // OSM way/191994277
        "centre educatif montessori": { lat: 3.8942433, lon: 11.5115463 }, // OSM node/6339845082
        "centre et technique likalo": { lat: 3.8738624, lon: 11.5298612 }, // OSM way/192817701
        "centre linguistique sino-cameroun": { lat: 3.9697947, lon: 11.5964792 }, // OSM way/292320705
        "centre pilote informatique": { lat: 3.8429354, lon: 11.5108717 }, // OSM node/4439549962
        "centre professionnel don bosco": { lat: 3.8676981, lon: 11.5591083 }, // OSM way/219988753
        "centre social d'arrondissement de yaoundé 5": { lat: 3.8704187, lon: 11.5326497 }, // OSM node/7172001793
        "centre éducatif bilingue le cenacle": { lat: 3.7859013, lon: 11.4697307 }, // OSM node/13141035594
        "centre éducatif bilingüe les petits lapins": { lat: 3.9454961, lon: 11.5146448 }, // OSM way/219457694
        "centre éducatif marie madeleine": { lat: 3.8532065, lon: 11.5614580 }, // OSM way/219988760
        "centre éducatif meyom meyeme": { lat: 3.8764151, lon: 11.4832287 }, // OSM way/219665230
        "cepad (site 1)": { lat: 3.8521953, lon: 11.5346335 }, // OSM way/192850396
        "cepad (site 2)": { lat: 3.8242255, lon: 11.5188935 }, // OSM way/193522828
        "certif sorawell": { lat: 3.8764627, lon: 11.5437661 }, // OSM node/7172073346
        "ces de mendong": { lat: 3.8324464, lon: 11.4635980 }, // OSM way/609752652
        "cesbi": { lat: 3.8403860, lon: 11.4581166 }, // OSM node/5775378354
        "cet1 emerande ngoulmekong": { lat: 3.9246623, lon: 11.5600222 }, // OSM way/191825593
        "cetg ekani eyunga": { lat: 3.8730491, lon: 11.4798318 }, // OSM way/192809931
        "ceti jeanne alégué messi": { lat: 3.8454697, lon: 11.5023092 }, // OSM way/219833714
        "ceti notre-dame": { lat: 3.8665899, lon: 11.5287223 }, // OSM way/219833715
        "ceti sacré-coeur": { lat: 3.8759491, lon: 11.4949952 }, // OSM way/192811720
        "ceti stella-maris": { lat: 3.8764576, lon: 11.4826835 }, // OSM way/192811263
        "cetic": { lat: 3.8601833, lon: 11.5045750 }, // OSM way/219836590
        "cetic communale": { lat: 3.8792648, lon: 11.5165928 }, // OSM node/6311081032
        "cetic de ngoaekelle": { lat: 3.8600454, lon: 11.5049498 }, // OSM node/11752575588
        "chantal t": { lat: 3.8385232, lon: 11.5473662 }, // OSM way/193511459
        "chrccss christian comprehensive secondary school nkolmbong etoudi-yde": { lat: 3.9258779, lon: 11.5488410 }, // OSM node/7174944901
        "christian renaissance complex": { lat: 3.8564303, lon: 11.4932966 }, // OSM way/192844201
        "cirtef": { lat: 3.8765567, lon: 11.5210259 }, // OSM way/192812328
        "citec": { lat: 3.8415024, lon: 11.4982429 }, // OSM way/193504575
        "city bilangual academy": { lat: 3.8483222, lon: 11.4775953 }, // OSM way/192873468
        "college bilingue": { lat: 3.8958978, lon: 11.5752445 }, // OSM node/13282750171
        "college bilingue epassi felix": { lat: 3.8927711, lon: 11.4503687 }, // OSM node/7163152978
        "college enfant d'afrique": { lat: 3.9447260, lon: 11.5167379 }, // OSM way/191641919
        "college mathieu & claire": { lat: 3.8910688, lon: 11.5615694 }, // OSM node/7174870313
        "college polyvalent la perle plus (site 1)": { lat: 3.8804061, lon: 11.4656161 }, // OSM node/7163377465
        "college polyvalent la perle plus (site 2)": { lat: 3.8696763, lon: 11.4765236 }, // OSM node/7163398010
        "college polyvalent saint-marc": { lat: 3.8894953, lon: 11.5560508 }, // OSM node/7174885892
        "college prive laic xavier ebomo": { lat: 3.8890417, lon: 11.4696473 }, // OSM way/219665246
        "college privé mvom nnam": { lat: 3.9508668, lon: 11.5039698 }, // OSM way/219458763
        "collège allemand braunschweig": { lat: 3.8156318, lon: 11.5384260 }, // OSM way/221900258
        "collège b. foche": { lat: 3.8821333, lon: 11.5592698 }, // OSM way/192779789
        "collège bilingue d'enseignement technique industriel et commercial": { lat: 3.9005839, lon: 11.5902246 }, // OSM node/13288668520
        "collège bilingue dja'ankeu": { lat: 3.8783955, lon: 11.5541481 }, // OSM node/7171344894
        "collège bilingue foch": { lat: 3.8818886, lon: 11.5593579 }, // OSM node/7171343095
        "collège bilingue gadeen": { lat: 3.8886537, lon: 11.5999175 }, // OSM node/13282750181
        "collège bilingue jeunesse lumière": { lat: 3.8304592, lon: 11.5298013 }, // OSM way/221900259
        "collège bilingue kiatabala ( fonamco)": { lat: 3.8959504, lon: 11.4584412 }, // OSM node/7163173980
        "collège bilingue mã¼ller": { lat: 3.9245724, lon: 11.5913889 }, // OSM node/13288668516
        "collège bilingue notre dame de la bonne semence": { lat: 3.9054042, lon: 11.5614554 }, // OSM node/7174914752
        "collège bilingue tcheutchoua": { lat: 3.9094208, lon: 11.5385869 }, // OSM node/7174880738
        "collège bilingue vie voltarienne": { lat: 3.9000451, lon: 11.5679559 }, // OSM node/7174887177
        "collège bilingue yondo": { lat: 3.8228523, lon: 11.5263266 }, // OSM way/193533374
        "collège catholique bilingue saint marc": { lat: 3.9691363, lon: 11.5958499 }, // OSM node/13288300660
        "collège charles et thèrése mbakop": { lat: 3.8884073, lon: 11.5151895 }, // OSM way/219833718
        "collège d'enseignement technique indistriel et commercial djonou": { lat: 3.8410767, lon: 11.4909321 }, // OSM way/219833721
        "collège de l'espérance": { lat: 3.8919587, lon: 11.5438984 }, // OSM node/7172072780
        "collège de la retraite": { lat: 3.8738232, lon: 11.5144951 }, // OSM way/199028526
        "collège des sciences et techniques industrielles": { lat: 3.8608139, lon: 11.4839098 }, // OSM way/192840280
        "collège diderot": { lat: 3.8014083, lon: 11.4943001 }, // OSM way/219570926
        "collège ebanda": { lat: 3.8464287, lon: 11.4879725 }, // OSM way/191166258
        "collège fondation de vie volta rien voltarienne": { lat: 3.8966268, lon: 11.5672560 }, // OSM node/7174884755
        "collège fotso": { lat: 3.8232595, lon: 11.5268256 }, // OSM way/221900260
        "collège frantz fanon": { lat: 3.8523552, lon: 11.5369635 }, // OSM way/192850421
        "collège françois-xavier vogt": { lat: 3.8410009, lon: 11.5002522 }, // OSM way/222859465
        "collège georges brassens": { lat: 3.9073188, lon: 11.5537280 }, // OSM node/7174916341
        "collège itse": { lat: 3.8317311, lon: 11.4716578 }, // OSM node/10171184320
        "collège jardin d'eden": { lat: 3.8458011, lon: 11.5448203 }, // OSM way/192871378
        "collège jesus marie": { lat: 3.8152472, lon: 11.4784660 }, // OSM node/12872087001
        "collège jules ferry": { lat: 3.8212665, lon: 11.4736374 }, // OSM node/10171194718
        "collège jules yad-zal": { lat: 3.7990983, lon: 11.4810553 }, // OSM way/219571000
        "collège la dignité": { lat: 3.8790982, lon: 11.5500815 }, // OSM node/7171344898
        "collège la fraternité adana yaoundé": { lat: 3.9289552, lon: 11.5605837 }, // OSM node/7174940856
        "collège la mefou": { lat: 3.8624008, lon: 11.5356891 }, // OSM way/219956421
        "collège le succès": { lat: 3.9095814, lon: 11.5477976 }, // OSM node/7174928455
        "collège les as": { lat: 3.8232656, lon: 11.5151683 }, // OSM way/193523102
        "collège les fonco": { lat: 3.8900599, lon: 11.4556345 }, // OSM node/7163215780
        "collège les oisillons": { lat: 3.8609299, lon: 11.4830911 }, // OSM way/219665259
        "collège madeleine": { lat: 3.8512801, lon: 11.5211861 }, // OSM way/192852791
        "collège marcus garvey": { lat: 3.8947552, lon: 11.5992316 }, // OSM node/13282750166
        "collège marie bernard": { lat: 3.8798693, lon: 11.5983007 }, // OSM node/13282750153
        "collège mokala": { lat: 3.8582126, lon: 11.4738682 }, // OSM way/219665240
        "collège mont valerien": { lat: 3.8451523, lon: 11.5340725 }, // OSM way/192865170
        "collège notre dame de victoire": { lat: 3.8665064, lon: 11.5292682 }, // OSM node/7171347834
        "collège polyvalent bilingue sainte geace": { lat: 3.8968902, lon: 11.5867502 }, // OSM node/13288662096
        "collège polyvalent saint albert nkolfoulou": { lat: 3.9183265, lon: 11.5781309 }, // OSM node/13288662091
        "collège polyvalent saint augustin. campus b": { lat: 3.8988641, lon: 11.5612489 }, // OSM node/7174887002
        "collège polyvalent st augustin": { lat: 3.8989112, lon: 11.5550000 }, // OSM node/4375557431
        "collège prive pharadas": { lat: 3.8663655, lon: 11.5384971 }, // OSM way/192830083
        "collège privé atangana essomba": { lat: 3.8507745, lon: 11.5329383 }, // OSM way/219956419
        "collège privé larousse": { lat: 3.8703565, lon: 11.5336249 }, // OSM node/7172001794
        "collège privé laïc ekani eyenga": { lat: 3.8730762, lon: 11.4797951 }, // OSM node/7163203062
        "collège privé laïc la grâce": { lat: 3.8921721, lon: 11.4957924 }, // OSM way/192728295
        "collège privé laïc notre dame les beatitudes": { lat: 3.8579681, lon: 11.4810504 }, // OSM way/219665243
        "collège privé les bambis": { lat: 3.7997757, lon: 11.4999811 }, // OSM way/219569287
        "collège privé les lilas": { lat: 3.8956713, lon: 11.5672639 }, // OSM node/7174884756
        "collège privé marie albert ii": { lat: 3.8485510, lon: 11.5499109 }, // OSM way/219988762
        "collège privé mongo beti": { lat: 3.8747050, lon: 11.5414007 }, // OSM node/7172073345
        "collège privé montesquieu": { lat: 3.8616601, lon: 11.5241526 }, // OSM node/7172006967
        "collège protestant des frères unis": { lat: 3.8436897, lon: 11.5355585 }, // OSM way/219956420
        "collège protestant jhonson": { lat: 3.8826904, lon: 11.5200206 }, // OSM way/219833720
        "collège saint-benoît": { lat: 3.8438824, lon: 11.5097610 }, // OSM way/831764123
        "collège socrate elandi": { lat: 3.9489106, lon: 11.5222640 }, // OSM node/5748984223
        "collège technique industrial et general de nyom ii": { lat: 3.9604400, lon: 11.5256342 }, // OSM way/219226465
        "collège venus": { lat: 3.8841847, lon: 11.4641107 }, // OSM node/7163369505
        "collège victor hugo": { lat: 3.8374652, lon: 11.4958841 }, // OSM way/191166259
        "collége d'enseignement technique industriel des benedictins du mont fébé": { lat: 3.9160094, lon: 11.4981074 }, // OSM way/219833723
        "collége fido": { lat: 3.9152185, lon: 11.5351206 }, // OSM way/219956422
        "collége jean tabi": { lat: 3.9181313, lon: 11.5254593 }, // OSM way/219833722
        "collége les lauréats": { lat: 3.8754651, lon: 11.5604702 }, // OSM way/219988768
        "collége prime fapo": { lat: 3.9218425, lon: 11.5329922 }, // OSM way/219325825
        "complexe académique bilingue benisuza": { lat: 3.7896018, lon: 11.5093017 }, // OSM way/193582941
        "complexe privé laïc excellente plus": { lat: 3.8713957, lon: 11.4732216 }, // OSM node/7163385834
        "complexe scolaire adventiste d'odza": { lat: 3.8029972, lon: 11.5194566 }, // OSM way/219573348
        "complexe scolaire bilingue benta": { lat: 3.8529716, lon: 11.4594399 }, // OSM node/7163305824
        "complexe scolaire bilingue david augustin": { lat: 3.7956596, lon: 11.5012955 }, // OSM node/13781676151
        "complexe scolaire bilingue emmanuel": { lat: 3.9468489, lon: 11.5858576 }, // OSM node/13288300678
        "complexe scolaire bilingue international qu'on madina": { lat: 3.9256575, lon: 11.5877709 }, // OSM node/13288668517
        "complexe scolaire bilingue international quin madina": { lat: 3.9251617, lon: 11.5875950 }, // OSM node/13288662079
        "complexe scolaire bilingue la lumière": { lat: 3.8413431, lon: 11.4769086 }, // OSM node/10225353917
        "complexe scolaire bilingue la sophia": { lat: 3.9255362, lon: 11.5988956 }, // OSM node/13288668511
        "complexe scolaire bilingue le cénacle 2": { lat: 3.8776425, lon: 11.5742343 }, // OSM node/13282750178
        "complexe scolaire bilingue les futurs savants": { lat: 3.9259896, lon: 11.5217763 }, // OSM node/5933156785
        "complexe scolaire bilingue les kamites": { lat: 3.9463025, lon: 11.5770079 }, // OSM node/13288300632
        "complexe scolaire bilingue mbeukam": { lat: 3.8998399, lon: 11.5479934 }, // OSM node/7172072782
        "complexe scolaire bilingue paul mintong": { lat: 3.8114501, lon: 11.5407158 }, // OSM way/221900261
        "complexe scolaire bilingue pierre julien": { lat: 3.9327132, lon: 11.5810738 }, // OSM node/13288300676
        "complexe scolaire bilingue sainte grace": { lat: 3.8964871, lon: 11.5879558 }, // OSM node/13288668506
        "complexe scolaire bilingue sophia": { lat: 3.9250951, lon: 11.5986266 }, // OSM node/13288662099
        "complexe scolaire de l'excellence": { lat: 3.7958649, lon: 11.5170398 }, // OSM way/219568849
        "complexe scolaire dream la roseraie": { lat: 3.8902937, lon: 11.5629708 }, // OSM way/219988770
        "complexe scolaire fonamco": { lat: 3.8961686, lon: 11.4585029 }, // OSM way/219665260
        "complexe scolaire fondation vie voltarienne": { lat: 3.8979917, lon: 11.5659215 }, // OSM node/7174887178
        "complexe scolaire ile educative": { lat: 3.9261998, lon: 11.5250616 }, // OSM way/219451266
        "complexe scolaire imhotep": { lat: 3.9195122, lon: 11.5756604 }, // OSM node/13288668518
        "complexe scolaire internatinale la gaieté": { lat: 3.8815280, lon: 11.5135301 }, // OSM way/1450203436
        "complexe scolaire jean body zibi": { lat: 3.8966453, lon: 11.4914115 }, // OSM way/192693118
        "complexe scolaire knowledge": { lat: 3.9074867, lon: 11.5829346 }, // OSM node/13288662081
        "complexe scolaire les coccinelles": { lat: 3.8960079, lon: 11.4936251 }, // OSM way/219833724
        "complexe scolaire les polytechniciens": { lat: 3.8945067, lon: 11.5635053 }, // OSM node/7174884754
        "complexe scolaire privé saint exupéry": { lat: 3.8774581, lon: 11.5754743 }, // OSM node/13282750158
        "complexe scolaire roméo": { lat: 3.9159020, lon: 11.5608922 }, // OSM node/7174941499
        "complexe scolaire thecla": { lat: 3.8730552, lon: 11.4801136 }, // OSM node/7163203061
        "complexe scolaire yona": { lat: 3.8720574, lon: 11.4533972 }, // OSM node/7163338978
        "complexe tim engineering": { lat: 3.9126039, lon: 11.5447578 }, // OSM node/7174911086
        "complexe éducatif privé laïc essomba": { lat: 3.8752834, lon: 11.5499130 }, // OSM node/7172006243
        "cosab": { lat: 3.7954009, lon: 11.4792720 }, // OSM way/193566607
        "cosbie": { lat: 3.8261613, lon: 11.4704639 }, // OSM node/10171194217
        "cpl la colombe": { lat: 3.8271113, lon: 11.4895080 }, // OSM way/221650378
        "cpl la forge": { lat: 3.9558542, lon: 11.5320505 }, // OSM way/191638695
        "crispefp": { lat: 3.9049747, lon: 11.5371278 }, // OSM node/7174917300
        "crèche franjomerje calinou": { lat: 3.9163425, lon: 11.5773409 }, // OSM node/13288662084
        "csb les suprêmes": { lat: 3.8993823, lon: 11.5440412 }, // OSM way/192693224
        "csb royal knowledge": { lat: 3.9448163, lon: 11.5748680 }, // OSM node/13288300618
        "csb seat of wisdom": { lat: 3.9004399, lon: 11.5312007 }, // OSM way/219956416
        "csbic la clairière": { lat: 3.8982254, lon: 11.5037133 }, // OSM way/192687724
        "csi la gaité": { lat: 3.8808222, lon: 11.5136987 }, // OSM node/6316081613
        "ctsp": { lat: 3.8795966, lon: 11.5141278 }, // OSM node/6310782596
        "cétic de ngoaekélé": { lat: 3.8598755, lon: 11.5048625 }, // OSM node/11752574858
        "diba bilingual school": { lat: 3.9043525, lon: 11.5509519 }, // OSM node/7174904977
        "dina bélanger": { lat: 3.8172033, lon: 11.4752546 }, // OSM node/5774772415
        "disney school": { lat: 3.9227047, lon: 11.5814064 }, // OSM node/13288662094
        "divine bilingual international complex school": { lat: 3.9558767, lon: 11.5783250 }, // OSM node/13288300673
        "djionou": { lat: 3.8480994, lon: 11.4623752 }, // OSM way/192881125
        "dynamisme bilingual nursery and primary school": { lat: 3.8602702, lon: 11.5323966 }, // OSM node/5746305921
        "ecole bilingue ange et léonce": { lat: 3.9457753, lon: 11.5793499 }, // OSM node/13288300638
        "ecole bilingue bibi": { lat: 3.7922084, lon: 11.5222759 }, // OSM node/2040970121
        "ecole bilingue les premices": { lat: 3.8829881, lon: 11.4563202 }, // OSM way/192733613
        "ecole catholique bilingue saint marc": { lat: 3.9687687, lon: 11.5948835 }, // OSM node/13288300651
        "ecole charles lwuanga": { lat: 3.8593403, lon: 11.5321741 }, // OSM way/219956453
        "ecole d'amélie": { lat: 3.8847634, lon: 11.4624555 }, // OSM way/219665397
        "ecole de musique art-ethics": { lat: 3.8495799, lon: 11.4950463 }, // OSM way/192880952
        "ecole francophone entré cnps messassi": { lat: 3.9444964, lon: 11.5243621 }, // OSM node/11975417208
        "ecole koweit": { lat: 3.7993819, lon: 11.5218011 }, // OSM way/193577350
        "ecole laïc bilingue": { lat: 3.7923492, lon: 11.4505177 }, // OSM way/519122356
        "ecole materbellt et primaire saint augustin": { lat: 3.8994592, lon: 11.5548256 }, // OSM node/11711636420
        "ecole maternelle de nkolgong": { lat: 3.9248644, lon: 11.4619695 }, // OSM node/1067272288
        "ecole maternelle et primaire bilingue du cce": { lat: 3.8797639, lon: 11.5142271 }, // OSM node/6339664617
        "ecole maternelle et primaire bilingue la vigne": { lat: 3.9600826, lon: 11.5988164 }, // OSM node/13288300663
        "ecole maternelle et primaire de nkolgong": { lat: 3.9252269, lon: 11.4625560 }, // OSM node/1067272384
        "ecole maternelle et primaire français fustel de coulanges": { lat: 3.8490603, lon: 11.5127039 }, // OSM way/188126778
        "ecole maternelle publique de mballa ii": { lat: 3.8996976, lon: 11.5259846 }, // OSM node/10180731428
        "ecole normale d'instituteurs de l'enseignement technique (eniet)": { lat: 3.9216942, lon: 11.5946317 }, // OSM node/13288668512
        "ecole primaire et maternelle bilingue centre albert einstein": { lat: 3.8893984, lon: 11.5858953 }, // OSM node/13282750163
        "ecole primaire laic les princes intelligents": { lat: 3.8774556, lon: 11.4597246 }, // OSM way/219665262
        "ecole primaire le prodige": { lat: 3.8436549, lon: 11.4762264 }, // OSM way/192866999
        "ecole primaire publique de mballa ii": { lat: 3.8995946, lon: 11.5255058 }, // OSM node/10180731429
        "ecole primaire zibic": { lat: 3.8512145, lon: 11.4881123 }, // OSM way/192843083
        "ecole privee mvogo et mbida": { lat: 3.9409130, lon: 11.5181521 }, // OSM node/11975462494
        "ecole privée bilingue laïque nouton": { lat: 3.8820496, lon: 11.5007345 }, // OSM node/5661484427
        "ecole publique d'abom ba'aba": { lat: 3.8895256, lon: 11.5743695 }, // OSM node/13282750175
        "ecole publique de mvan": { lat: 3.8242301, lon: 11.5158470 }, // OSM way/221359099
        "ecole publique de ngona": { lat: 3.8844285, lon: 11.5939279 }, // OSM node/13282750173
        "ecole publique maternelle de la cnps": { lat: 3.8588692, lon: 11.5364214 }, // OSM way/192840052
        "ecole publique oyom-abang g2a": { lat: 3.8790055, lon: 11.4733212 }, // OSM way/192798297
        "ecole publique saint joachin nkolbeck": { lat: 3.8630232, lon: 11.5446912 }, // OSM way/192846240
        "ecole saint jean baptiste": { lat: 3.8941568, lon: 11.5999670 }, // OSM node/13282750183
        "ecole seraphine mvondo": { lat: 3.8757984, lon: 11.5558084 }, // OSM way/219988775
        "eden": { lat: 3.8588074, lon: 11.5473276 }, // OSM way/192840199
        "eec": { lat: 3.8276511, lon: 11.5028980 }, // OSM way/193526920
        "effa gaston": { lat: 3.8586016, lon: 11.5320639 }, // OSM way/219956415
        "elgra school complex": { lat: 3.8241576, lon: 11.4695632 }, // OSM node/10208355917
        "elisabeth holistic bilingual school complex": { lat: 3.8816448, lon: 11.5862806 }, // OSM node/13282750157
        "em publique": { lat: 3.8244499, lon: 11.5060934 }, // OSM way/193522211
        "emira anglo saxon school": { lat: 3.9345882, lon: 11.5068670 }, // OSM node/9952480417
        "emp bilingue": { lat: 3.8855370, lon: 11.4888900 }, // OSM way/192786881
        "empb la grâce divine": { lat: 3.7845658, lon: 11.4895236 }, // OSM way/193588549
        "empb mapokam": { lat: 3.8997838, lon: 11.5410169 }, // OSM way/219956424
        "empb meno": { lat: 3.8951480, lon: 11.5431403 }, // OSM way/192686405
        "empp langue bilingue le pavillon": { lat: 3.9320820, lon: 11.5509769 }, // OSM way/219451216
        "english high school": { lat: 3.8467113, lon: 11.4973971 }, // OSM way/219833729
        "enieg et école la pensée": { lat: 3.8438617, lon: 11.5604309 }, // OSM way/219988773
        "eniegb": { lat: 3.8923177, lon: 11.5258338 }, // OSM way/193963060
        "ep ahala": { lat: 3.8113952, lon: 11.5033855 }, // OSM way/221650381
        "ep hata": { lat: 3.8267594, lon: 11.5049443 }, // OSM way/193528795
        "ep nsam": { lat: 3.8264360, lon: 11.5105949 }, // OSM way/221650383
        "epb clin d'œil": { lat: 3.8746371, lon: 11.5439769 }, // OSM way/219956425
        "epc": { lat: 3.7812295, lon: 11.5265785 }, // OSM way/193587931
        "epc notre dame": { lat: 3.8427441, lon: 11.5087335 }, // OSM way/193506862
        "epl les charlottins": { lat: 3.9162062, lon: 11.5313381 }, // OSM way/219956426
        "eplb canne et coussinet": { lat: 3.8775139, lon: 11.5506087 }, // OSM way/192813916
        "epm le phare": { lat: 3.8930477, lon: 11.5488437 }, // OSM node/8500526492
        "epmb bribean": { lat: 3.9110682, lon: 11.5372385 }, // OSM way/192009143
        "epmb cadef": { lat: 3.9033378, lon: 11.5506755 }, // OSM way/192023289
        "epmb les roitelets": { lat: 3.8854818, lon: 11.5601852 }, // OSM way/219988776
        "eseda": { lat: 3.8723619, lon: 11.5121511 }, // OSM node/6308029598
        "essaca": { lat: 3.8851501, lon: 11.5143797 }, // OSM way/192777770
        "essama virtual": { lat: 3.8392715, lon: 11.4747539 }, // OSM node/5240491985
        "etongo nsan": { lat: 3.8184821, lon: 11.4936347 }, // OSM way/193539264
        "faith comprehensive high school": { lat: 3.8562540, lon: 11.4931663 }, // OSM node/4500092306
        "faithful infant school": { lat: 3.8411755, lon: 11.5573892 }, // OSM node/13224021686
        "flourishing bilingual school": { lat: 3.8562509, lon: 11.4569062 }, // OSM node/7156347866
        "fondation clément onana": { lat: 3.8388917, lon: 11.5447689 }, // OSM way/219956429
        "fondation scolaire a.a.": { lat: 3.8137636, lon: 11.5024926 }, // OSM way/193552596
        "fonko bilingual institute": { lat: 3.8900827, lon: 11.4556725 }, // OSM node/7163333192
        "forepa": { lat: 3.8122365, lon: 11.5009208 }, // OSM way/193552826
        "foyer social": { lat: 3.8493758, lon: 11.4963322 }, // OSM node/13273014817
        "franky academic complex annexe soa": { lat: 3.9381233, lon: 11.5827153 }, // OSM node/13288300624
        "franky school": { lat: 3.8518219, lon: 11.4898089 }, // OSM way/192849579
        "françois xavier": { lat: 3.8650533, lon: 11.5394292 }, // OSM way/192830993
        "frazati": { lat: 3.8120276, lon: 11.4912158 }, // OSM node/11530148876
        "gabriella bilingual school": { lat: 3.8746895, lon: 11.4748331 }, // OSM way/192799056
        "gate of heaven": { lat: 3.8966936, lon: 11.5957166 }, // OSM node/13282750164
        "gbps": { lat: 3.8339595, lon: 11.4844488 }, // OSM way/191166260
        "gbs angels": { lat: 3.8300810, lon: 11.4945677 }, // OSM way/221650385
        "gbs blue bells": { lat: 3.9066711, lon: 11.5997739 }, // OSM node/13282750170
        "gbs cherub's": { lat: 3.8306547, lon: 11.4950760 }, // OSM way/193510253
        "gbs eden solly": { lat: 3.8297453, lon: 11.5095054 }, // OSM way/221650386
        "gbs greenhills arc": { lat: 3.8226370, lon: 11.4880440 }, // OSM way/221650387
        "gbs la rochelle": { lat: 3.8264774, lon: 11.4896884 }, // OSM way/193526198
        "gbs la rosière": { lat: 3.8243679, lon: 11.4891961 }, // OSM way/221650388
        "gbs les dégourdis": { lat: 3.8259927, lon: 11.4805915 }, // OSM node/5774964106
        "gbs les majors": { lat: 3.8291298, lon: 11.4997993 }, // OSM way/193512482
        "gbs les martinaux": { lat: 3.9001054, lon: 11.5991429 }, // OSM node/13282750161
        "gbs notre dame de la charité": { lat: 3.8726961, lon: 11.5763585 }, // OSM node/13282750172
        "gbs rouselle": { lat: 3.9037114, lon: 11.5906974 }, // OSM node/13288668504
        "gbs sapins": { lat: 3.8282730, lon: 11.4808387 }, // OSM way/193522480
        "gbs sigmund freud": { lat: 3.8418257, lon: 11.4648576 }, // OSM way/219665263
        "gbs ymca": { lat: 3.8299413, lon: 11.4610312 }, // OSM way/219665264
        "genius trilingual college": { lat: 3.8791945, lon: 11.4508136 }, // OSM node/7163351486
        "gens": { lat: 3.8360453, lon: 11.4876742 }, // OSM way/219833730
        "gis yaoundé": { lat: 3.9404883, lon: 11.5786717 }, // OSM node/13288300615
        "god bless bilingual school": { lat: 3.7982925, lon: 11.5240442 }, // OSM way/193577341
        "goethe-institut yaoundé": { lat: 3.8966422, lon: 11.5069611 }, // OSM way/533751939
        "golden bilingual school": { lat: 3.8846581, lon: 11.5636104 }, // OSM way/219988784
        "golden leaders": { lat: 3.8831334, lon: 11.5819317 }, // OSM node/13282750185
        "gopal": { lat: 3.8956222, lon: 11.5346149 }, // OSM way/192685677
        "gosenups": { lat: 3.8983204, lon: 11.4908955 }, // OSM way/192688952
        "gouvernemental bilingual primary school": { lat: 3.8613279, lon: 11.5349974 }, // OSM way/192844109
        "greener pastures international school": { lat: 3.8013751, lon: 11.5214307 }, // OSM way/1323261345
        "groupe bilingue scolaire les champs de lys": { lat: 3.8348140, lon: 11.4702911 }, // OSM way/219665266
        "groupe educatif du c.a.s.e": { lat: 3.9249846, lon: 11.5860110 }, // OSM node/13288662097
        "groupe inspad": { lat: 3.8988216, lon: 11.5233540 }, // OSM way/192685833
        "groupe scholaire bilingue la shekinah": { lat: 3.8588174, lon: 11.5398816 }, // OSM way/192845814
        "groupe scolaire bilingue academia": { lat: 3.8901676, lon: 11.5796501 }, // OSM node/13282750184
        "groupe scolaire bilingue alberto": { lat: 3.8798015, lon: 11.5559304 }, // OSM way/219988785
        "groupe scolaire bilingue am": { lat: 3.8776738, lon: 11.5938652 }, // OSM node/13282750167
        "groupe scolaire bilingue amacia block a": { lat: 3.8407662, lon: 11.5386835 }, // OSM way/193504335
        "groupe scolaire bilingue amacia block b": { lat: 3.8404147, lon: 11.5381042 }, // OSM way/193506913
        "groupe scolaire bilingue amacia block c": { lat: 3.8399716, lon: 11.5383317 }, // OSM way/193506518
        "groupe scolaire bilingue amihdaf": { lat: 3.9087607, lon: 11.5451529 }, // OSM way/219956430
        "groupe scolaire bilingue anyeng": { lat: 3.8296831, lon: 11.5342368 }, // OSM way/193530353
        "groupe scolaire bilingue asec": { lat: 3.8566661, lon: 11.4737256 }, // OSM way/219665267
        "groupe scolaire bilingue benita": { lat: 3.9322667, lon: 11.5972416 }, // OSM node/13288668502
        "groupe scolaire bilingue caré": { lat: 3.8461536, lon: 11.4606123 }, // OSM way/192869885
        "groupe scolaire bilingue cerec": { lat: 3.8384942, lon: 11.4874117 }, // OSM way/219833731
        "groupe scolaire bilingue dada et fils": { lat: 3.8451390, lon: 11.5345359 }, // OSM way/192875150
        "groupe scolaire bilingue dalmacha": { lat: 3.8403151, lon: 11.5467381 }, // OSM way/193511011
        "groupe scolaire bilingue dorcas": { lat: 3.9289011, lon: 11.5266475 }, // OSM way/219451464
        "groupe scolaire bilingue doux mignons": { lat: 3.8522494, lon: 11.5366627 }, // OSM way/192851602
        "groupe scolaire bilingue elohim": { lat: 3.8965266, lon: 11.4811730 }, // OSM way/219665268
        "groupe scolaire bilingue esperance (site 1)": { lat: 3.8502413, lon: 11.4647835 }, // OSM way/192872109
        "groupe scolaire bilingue esperance (site 2)": { lat: 3.8475785, lon: 11.4756430 }, // OSM way/219665269
        "groupe scolaire bilingue fajecam": { lat: 3.8479865, lon: 11.4651911 }, // OSM way/192869998
        "groupe scolaire bilingue fondation les louveteaux": { lat: 3.9000835, lon: 11.5691543 }, // OSM way/219988786
        "groupe scolaire bilingue fondation voltairenne": { lat: 3.8997710, lon: 11.5680423 }, // OSM way/192692850
        "groupe scolaire bilingue fouda mekinda (site 1)": { lat: 3.8532952, lon: 11.4888510 }, // OSM way/192843713
        "groupe scolaire bilingue fouda mekinda (site 2)": { lat: 3.8524644, lon: 11.4896372 }, // OSM way/219833732
        "groupe scolaire bilingue frangis": { lat: 3.9236793, lon: 11.5698081 }, // OSM node/13288662082
        "groupe scolaire bilingue franky": { lat: 3.8514809, lon: 11.4896874 }, // OSM way/219833733
        "groupe scolaire bilingue germaine": { lat: 3.8114744, lon: 11.5254897 }, // OSM way/193555763
        "groupe scolaire bilingue germaine bangou": { lat: 3.9313591, lon: 11.5369111 }, // OSM way/191805027
        "groupe scolaire bilingue gloire olympique": { lat: 3.8013266, lon: 11.5335778 }, // OSM way/221900262
        "groupe scolaire bilingue gran senéve": { lat: 3.9508987, lon: 11.5244565 }, // OSM way/191644364
        "groupe scolaire bilingue harvard": { lat: 3.8568182, lon: 11.4750063 }, // OSM way/219665273
        "groupe scolaire bilingue heda": { lat: 3.9423941, lon: 11.5885436 }, // OSM node/13288300637
        "groupe scolaire bilingue honoris causa": { lat: 3.7953901, lon: 11.4903301 }, // OSM node/4381909990
        "groupe scolaire bilingue iles des anges": { lat: 3.9515936, lon: 11.5310557 }, // OSM node/2286113631
        "groupe scolaire bilingue international nesto": { lat: 3.8540600, lon: 11.5049833 }, // OSM node/13800887171
        "groupe scolaire bilingue jean jacques rousseau de nyon ii": { lat: 3.9629917, lon: 11.5240786 }, // OSM way/219226466
        "groupe scolaire bilingue jean xxiii": { lat: 3.9411705, lon: 11.5850942 }, // OSM node/13288300617
        "groupe scolaire bilingue jumping jacks": { lat: 3.8565610, lon: 11.4937563 }, // OSM way/219833734
        "groupe scolaire bilingue l'aurore": { lat: 3.8817602, lon: 11.5583589 }, // OSM node/7171343094
        "groupe scolaire bilingue la boussole": { lat: 3.9236885, lon: 11.5388556 }, // OSM way/219326491
        "groupe scolaire bilingue la farandole": { lat: 3.8201197, lon: 11.5519048 }, // OSM node/13226597157
        "groupe scolaire bilingue la fontaine": { lat: 3.8447981, lon: 11.4725479 }, // OSM way/219665276
        "groupe scolaire bilingue la fontaine des savoirs": { lat: 3.9540347, lon: 11.5266697 }, // OSM way/219456690
        "groupe scolaire bilingue la fougère": { lat: 3.7877611, lon: 11.5214951 }, // OSM way/193583126
        "groupe scolaire bilingue la fraternité": { lat: 3.8963235, lon: 11.5654118 }, // OSM way/219988789
        "groupe scolaire bilingue la félicité": { lat: 3.8455423, lon: 11.4602613 }, // OSM way/219665280
        "groupe scolaire bilingue la lumiére": { lat: 3.9337466, lon: 11.5095593 }, // OSM way/219455271
        "groupe scolaire bilingue la perche": { lat: 3.8893237, lon: 11.4554070 }, // OSM way/219665283
        "groupe scolaire bilingue la performance": { lat: 3.9042638, lon: 11.5969468 }, // OSM node/13282750156
        "groupe scolaire bilingue la victoire": { lat: 3.9554447, lon: 11.5309858 }, // OSM way/191638991
        "groupe scolaire bilingue la voie de la sagesse": { lat: 3.9260520, lon: 11.5793598 }, // OSM node/13288662087
        "groupe scolaire bilingue le bercail": { lat: 3.8532821, lon: 11.4836015 }, // OSM way/192848230
        "groupe scolaire bilingue le flambeau": { lat: 3.9288350, lon: 11.5197245 }, // OSM node/5933156787
        "groupe scolaire bilingue le petit écolier": { lat: 3.8257391, lon: 11.5256464 }, // OSM way/221900263
        "groupe scolaire bilingue le prodige": { lat: 3.8447107, lon: 11.4751920 }, // OSM way/219665286
        "groupe scolaire bilingue le remil": { lat: 3.9322693, lon: 11.5139383 }, // OSM way/191803279
        "groupe scolaire bilingue les adorables": { lat: 3.8978562, lon: 11.5413530 }, // OSM way/192686162
        "groupe scolaire bilingue les amis": { lat: 3.8532270, lon: 11.5376129 }, // OSM way/192852372
        "groupe scolaire bilingue les anges": { lat: 3.8284117, lon: 11.5554715 }, // OSM way/221900264
        "groupe scolaire bilingue les bertillets": { lat: 3.9579767, lon: 11.5201307 }, // OSM way/191632954
        "groupe scolaire bilingue les chants d'allégresse": { lat: 3.8449142, lon: 11.4590510 }, // OSM way/219665289
        "groupe scolaire bilingue les franchinets": { lat: 3.8439275, lon: 11.4861577 }, // OSM way/219833737
        "groupe scolaire bilingue les levrauts": { lat: 3.8536387, lon: 11.4740136 }, // OSM way/192849108
        "groupe scolaire bilingue les martinets": { lat: 3.8998698, lon: 11.5242558 }, // OSM way/192697038
        "groupe scolaire bilingue les maximes": { lat: 3.8924684, lon: 11.5080285 }, // OSM node/6339860089
        "groupe scolaire bilingue les petits wagués": { lat: 3.9185628, lon: 11.5762287 }, // OSM node/13288662095
        "groupe scolaire bilingue les pierres préueuses": { lat: 3.9259593, lon: 11.5348033 }, // OSM way/219326492
        "groupe scolaire bilingue les pigeons": { lat: 3.8379939, lon: 11.4872985 }, // OSM way/219833738
        "groupe scolaire bilingue les piverts": { lat: 3.8884727, lon: 11.5415948 }, // OSM way/762820262
        "groupe scolaire bilingue les travailleurs": { lat: 3.8942687, lon: 11.5341145 }, // OSM way/219956433
        "groupe scolaire bilingue malaim and ayena": { lat: 3.9350117, lon: 11.5477018 }, // OSM way/219450999
        "groupe scolaire bilingue marie dominique": { lat: 3.8571091, lon: 11.5568470 }, // OSM way/192869718
        "groupe scolaire bilingue maternelle et primaire ndema": { lat: 3.8241367, lon: 11.5473159 }, // OSM way/193533365
        "groupe scolaire bilingue michelange": { lat: 3.8945744, lon: 11.5204324 }, // OSM node/6339756800
        "groupe scolaire bilingue monica": { lat: 3.9271499, lon: 11.5260741 }, // OSM node/5920594385
        "groupe scolaire bilingue new deal": { lat: 3.8755521, lon: 11.4646441 }, // OSM node/7163328145
        "groupe scolaire bilingue nil": { lat: 3.9321963, lon: 11.5217501 }, // OSM way/219455977
        "groupe scolaire bilingue nobel": { lat: 3.8943846, lon: 11.5857077 }, // OSM node/13288662098
        "groupe scolaire bilingue nono": { lat: 3.8574236, lon: 11.5510534 }, // OSM way/192842668
        "groupe scolaire bilingue numerique la mode": { lat: 3.9142839, lon: 11.5958440 }, // OSM node/13288662092
        "groupe scolaire bilingue obam jacky": { lat: 3.8746155, lon: 11.5449408 }, // OSM way/219956431
        "groupe scolaire bilingue persévérance des anges": { lat: 3.9305070, lon: 11.5956795 }, // OSM node/13288662086
        "groupe scolaire bilingue pl william booth": { lat: 3.9362135, lon: 11.5191963 }, // OSM way/191802781
        "groupe scolaire bilingue privé laïc les bâtisseurs": { lat: 3.8977610, lon: 11.5685117 }, // OSM node/14007229659
        "groupe scolaire bilingue privé les frères réunis": { lat: 3.9417895, lon: 11.5797254 }, // OSM node/13288300667
        "groupe scolaire bilingue reine des près": { lat: 3.8511927, lon: 11.4813414 }, // OSM way/192848528
        "groupe scolaire bilingue risetti toumwa": { lat: 3.9315916, lon: 11.5286809 }, // OSM way/219454289
        "groupe scolaire bilingue sagesse": { lat: 3.8368868, lon: 11.4872663 }, // OSM way/219833735
        "groupe scolaire bilingue saint-judith": { lat: 3.8543096, lon: 11.4715862 }, // OSM way/219665274
        "groupe scolaire bilingue saintes marie et juliana": { lat: 3.9593114, lon: 11.5883869 }, // OSM node/13288300639
        "groupe scolaire bilingue samaga": { lat: 3.9146023, lon: 11.5629422 }, // OSM way/219988787
        "groupe scolaire bilingue sarah": { lat: 3.8405487, lon: 11.5589644 }, // OSM way/219988788
        "groupe scolaire bilingue savoir": { lat: 3.8365591, lon: 11.4871659 }, // OSM way/219833736
        "groupe scolaire bilingue schekina": { lat: 3.9031393, lon: 11.5964739 }, // OSM node/13282750159
        "groupe scolaire bilingue soca": { lat: 3.9383353, lon: 11.5125130 }, // OSM way/191647742
        "groupe scolaire bilingue tasiko": { lat: 3.9295775, lon: 11.5034592 }, // OSM way/219455670
        "groupe scolaire bilingue tatsafduo": { lat: 3.9339496, lon: 11.5459491 }, // OSM way/219328259
        "groupe scolaire bilingue tedong": { lat: 3.8516750, lon: 11.4572538 }, // OSM node/7163305825
        "groupe scolaire bilingue tne new convenant prestige": { lat: 3.8885737, lon: 11.5841724 }, // OSM node/13282750165
        "groupe scolaire bilingue toussaint antoine": { lat: 3.8989719, lon: 11.5414872 }, // OSM way/219956432
        "groupe scolaire bilingue wisdom": { lat: 3.8401219, lon: 11.4913775 }, // OSM way/192857901
        "groupe scolaire bilingue îlot de l'espoir": { lat: 3.8645125, lon: 11.4986567 }, // OSM node/5885997885
        "groupe scolaire de djoungolo": { lat: 3.8726420, lon: 11.5328529 }, // OSM way/219956434
        "groupe scolaire fussée": { lat: 3.8659440, lon: 11.4877659 }, // OSM way/219833739
        "groupe scolaire international ena": { lat: 3.8997402, lon: 11.5889197 }, // OSM node/13288662090
        "groupe scolaire kjm": { lat: 3.8534109, lon: 11.5498443 }, // OSM way/219988792
        "groupe scolaire la salem": { lat: 3.8520919, lon: 11.5500612 }, // OSM way/192879574
        "groupe scolaire le bosquet": { lat: 3.9406677, lon: 11.5716643 }, // OSM way/1473874596
        "groupe scolaire lena": { lat: 3.8327985, lon: 11.5382252 }, // OSM way/193525454
        "groupe scolaire les libellues": { lat: 3.8949984, lon: 11.5226291 }, // OSM node/5933156686
        "groupe scolaire les mbohmelites": { lat: 3.8777298, lon: 11.4612263 }, // OSM way/219665297
        "groupe scolaire les pharaons": { lat: 3.8850437, lon: 11.5659052 }, // OSM node/7172071147
        "groupe scolaire les rois sages": { lat: 3.8791979, lon: 11.4730040 }, // OSM way/192799456
        "groupe scolaire les sauterelles": { lat: 3.8227570, lon: 11.5341650 }, // OSM way/221900265
        "groupe scolaire maternelle et primaire la prospérité": { lat: 3.8922708, lon: 11.5865025 }, // OSM node/13282750182
        "groupe scolaire monica": { lat: 3.9266698, lon: 11.5260137 }, // OSM node/6013525587
        "groupe scolaire privé bilingue laic irène patrini renato": { lat: 3.8883579, lon: 11.5895686 }, // OSM node/13282750169
        "groupe scolaire saint clement": { lat: 3.8873137, lon: 11.5759313 }, // OSM node/13282750154
        "groupe scolaire sylvain": { lat: 3.8185750, lon: 11.5320942 }, // OSM way/221900266
        "groupe scolaire taboula": { lat: 3.8289067, lon: 11.5384886 }, // OSM way/193527099
        "groupe scolaire yann et marina": { lat: 3.8398863, lon: 11.5329645 }, // OSM way/193504287
        "groupe scolaires bilingue": { lat: 3.8767533, lon: 11.4857741 }, // OSM way/192812872
        "gs la poussette": { lat: 3.8881570, lon: 11.5376134 }, // OSM way/193962836
        "gsb cosbie": { lat: 3.8261087, lon: 11.4705021 }, // OSM way/221650390
        "gsb holly trinity": { lat: 3.8274807, lon: 11.4817056 }, // OSM way/516852065
        "gsb les bénies de dieu": { lat: 3.9597281, lon: 11.5859126 }, // OSM node/13288300670
        "gsb les camerounais de demain": { lat: 3.9588333, lon: 11.5932382 }, // OSM node/13288300668
        "gsb petou zotebou": { lat: 3.8243880, lon: 11.5412847 }, // OSM node/13596646654
        "gsb valteg": { lat: 3.9508077, lon: 11.5950330 }, // OSM node/13288300636
        "gspl les petits futés": { lat: 3.8998385, lon: 11.5640476 }, // OSM way/219988782
        "harvester": { lat: 3.8673059, lon: 11.4937016 }, // OSM node/5893733789
        "hbpns": { lat: 3.8007054, lon: 11.4804146 }, // OSM node/4576641094
        "holy infant school": { lat: 3.8640912, lon: 11.4896664 }, // OSM way/219833740
        "holy trinity nps": { lat: 3.8273045, lon: 11.4816681 }, // OSM node/2040401655
        "i.s.e.i.g melen": { lat: 3.8681898, lon: 11.4949460 }, // OSM node/5756487726
        "ibb": { lat: 3.8408866, lon: 11.4668181 }, // OSM way/219665300
        "ict university": { lat: 3.9529298, lon: 11.5166902 }, // OSM node/7380363489
        "insitut siantou supérieur": { lat: 3.8493759, lon: 11.5207869 }, // OSM way/192868869
        "instic": { lat: 3.8543449, lon: 11.5295774 }, // OSM way/192853016
        "institut bilingue d'etoudi": { lat: 3.9260177, lon: 11.5220224 }, // OSM node/5933156786
        "institut bilingue les myriades plus": { lat: 3.9450094, lon: 11.5902080 }, // OSM node/13288300656
        "institut bilingue roger ampère": { lat: 3.8952175, lon: 11.4589628 }, // OSM node/7163173979
        "institut central instic": { lat: 3.8533284, lon: 11.5292292 }, // OSM way/192851615
        "institut de formation et de conservation du patrimoine audiovisuel": { lat: 3.8414710, lon: 11.5325578 }, // OSM way/191248667
        "institut de formation professionnelle group emak fish": { lat: 3.8827582, lon: 11.5913613 }, // OSM node/13282750176
        "institut des sciences médicales": { lat: 3.9433793, lon: 11.5743644 }, // OSM node/13288300674
        "institut jean bocchi": { lat: 3.8614923, lon: 11.5574478 }, // OSM way/204120172
        "institut la reference (1er et 2nd cycle)": { lat: 3.8965571, lon: 11.5635497 }, // OSM node/7174884753
        "institut laikairish": { lat: 3.8630460, lon: 11.5014965 }, // OSM node/11752403368
        "institut le jourdain": { lat: 3.8768022, lon: 11.4589472 }, // OSM node/7163230797
        "institut mgr rene marie graffin": { lat: 3.8697697, lon: 11.4678982 }, // OSM node/7163384781
        "institut mod'estta": { lat: 3.8921011, lon: 11.5515232 }, // OSM node/5766374553
        "institut mode'stta": { lat: 3.8766662, lon: 11.5315532 }, // OSM way/192815143
        "institut panafricain de formation paramédicale": { lat: 3.8472234, lon: 11.5231772 }, // OSM way/192874640
        "institut polytechnique lanile dipito maternelle et primaire bilingue": { lat: 3.8945368, lon: 11.5634284 }, // OSM way/219988796
        "institut polyvalent bilingue wagué": { lat: 3.9171503, lon: 11.5778829 }, // OSM node/13288668505
        "institut poussi": { lat: 3.8794144, lon: 11.4546722 }, // OSM node/7163230796
        "institut privé mbeukam": { lat: 3.8999195, lon: 11.5477440 }, // OSM way/192685934
        "institut rene graffin": { lat: 3.8696240, lon: 11.4684967 }, // OSM way/219665305
        "institut samba secondaire": { lat: 3.8673698, lon: 11.5300575 }, // OSM node/7171347833
        "institut supérieur bilingue la performance": { lat: 3.8985887, lon: 11.5859386 }, // OSM node/13288668510
        "institut supérieur des technologies agro pastorales appliquées": { lat: 3.9456616, lon: 11.5889493 }, // OSM node/13288300616
        "institut supérieur du sahel": { lat: 3.8375239, lon: 11.5174622 }, // OSM way/193504137
        "institut supérieur jimit (site 1)": { lat: 3.8587479, lon: 11.5048555 }, // OSM node/5748864523
        "institut supérieur jimit (site 2)": { lat: 3.8554699, lon: 11.4901845 }, // OSM node/5748892924
        "institut supérieur polytechnique les armandinsispa": { lat: 3.8829765, lon: 11.4985203 }, // OSM node/5878923885
        "institut tana ahanda": { lat: 3.8995909, lon: 11.5323194 }, // OSM way/192690864
        "institut technique et professionnel": { lat: 3.8668906, lon: 11.5587597 }, // OSM way/219988798
        "institut universitaire catholique sainte-thérèse": { lat: 3.8458653, lon: 11.5050261 }, // OSM way/192869466
        "institut zang mebenga": { lat: 3.8706919, lon: 11.5552559 }, // OSM way/192829791
        "institute mers": { lat: 3.9431961, lon: 11.5867885 }, // OSM node/13288300645
        "international bilingual academy": { lat: 3.8680059, lon: 11.4644198 }, // OSM way/192819667
        "ipbn": { lat: 3.8156489, lon: 11.4887302 }, // OSM way/193543044
        "ipl le jourdain": { lat: 3.8766899, lon: 11.4589799 }, // OSM way/192802243
        "iples": { lat: 3.8751155, lon: 11.5498896 }, // OSM way/192816748
        "iplex éducation": { lat: 3.8957177, lon: 11.5329404 }, // OSM way/192694762
        "iponi (site 1)": { lat: 3.8395785, lon: 11.4580932 }, // OSM node/5775378355
        "iponi (site 2)": { lat: 3.8402457, lon: 11.4589755 }, // OSM way/219665302
        "iprp": { lat: 3.8232889, lon: 11.4792103 }, // OSM way/221650393
        "iric": { lat: 3.8555967, lon: 11.4912187 }, // OSM node/6224341286
        "iseg (site 1)": { lat: 3.8586144, lon: 11.5246309 }, // OSM way/192839378
        "iseg (site 2)": { lat: 3.8409654, lon: 11.4894475 }, // OSM way/192861215
        "ispa": { lat: 3.8834135, lon: 11.4986635 }, // OSM node/6828021885
        "isumag": { lat: 3.8592793, lon: 11.5303106 }, // OSM node/6046495106
        "itie": { lat: 3.8440573, lon: 11.4785001 }, // OSM way/192867609
        "itse": { lat: 3.8317320, lon: 11.4715148 }, // OSM way/217003229
        "jean bocchi": { lat: 3.8632658, lon: 11.5530009 }, // OSM way/219988799
        "jeanne elise": { lat: 3.8277524, lon: 11.4968511 }, // OSM way/221650394
        "jordan": { lat: 3.8450524, lon: 11.4921144 }, // OSM way/219833745
        "jules ferry": { lat: 3.8212399, lon: 11.4736284 }, // OSM way/609710220
        "juris academize": { lat: 3.9674856, lon: 11.5936628 }, // OSM node/2997531360
        "king salomon nursery and primary school": { lat: 3.8962789, lon: 11.5671475 }, // OSM way/219988800
        "km business school": { lat: 3.9475287, lon: 11.5877825 }, // OSM node/13288300647
        "la buisson de bergere": { lat: 3.8578332, lon: 11.5476451 }, // OSM way/192838991
        "la clé du savoir i": { lat: 3.8685630, lon: 11.5694209 }, // OSM way/192831273
        "la clé du savoir ii": { lat: 3.8672417, lon: 11.5688281 }, // OSM way/192828652
        "la clé du succès": { lat: 3.8588895, lon: 11.5674235 }, // OSM way/204120522
        "la colombe": { lat: 3.8404866, lon: 11.4780387 }, // OSM way/192860165
        "la farandole de bastos": { lat: 3.8897904, lon: 11.5111975 }, // OSM node/6339811359
        "la noblesse": { lat: 3.8472413, lon: 11.4831473 }, // OSM way/192878222
        "la petite severine": { lat: 3.8608288, lon: 11.5368899 }, // OSM way/219956448
        "la pouponnière": { lat: 3.8262839, lon: 11.5101347 }, // OSM way/221650395
        "la reference": { lat: 3.8374222, lon: 11.5161314 }, // OSM way/219833776
        "la refondation": { lat: 3.7965473, lon: 11.5332082 }, // OSM way/219571705
        "la reférence": { lat: 3.9195131, lon: 11.5313140 }, // OSM way/219956438
        "la rosière": { lat: 3.8111210, lon: 11.4883738 }, // OSM way/221650396
        "la rosière supérieure": { lat: 3.8046271, lon: 11.4810006 }, // OSM way/609674202
        "la source du savoir": { lat: 3.8571125, lon: 11.5345249 }, // OSM way/192852182
        "lady bird": { lat: 3.8098511, lon: 11.5224230 }, // OSM way/193552790
        "le berger": { lat: 3.8606439, lon: 11.5540192 }, // OSM way/219988842
        "le bon berger": { lat: 3.8264149, lon: 11.5367416 }, // OSM node/13252997504
        "le classique": { lat: 3.9065637, lon: 11.5318269 }, // OSM way/219956439
        "le grand private bilingual school": { lat: 3.8748067, lon: 11.5879848 }, // OSM node/13282750168
        "le petit poucet": { lat: 3.8783471, lon: 11.4574062 }, // OSM way/192801228
        "le phoenix de soa": { lat: 3.9252372, lon: 11.5811284 }, // OSM node/13288662088
        "le samaritain": { lat: 3.7926193, lon: 11.4926849 }, // OSM way/193567014
        "le tremplin": { lat: 3.8410584, lon: 11.4984811 }, // OSM way/193505177
        "le verger": { lat: 3.8628044, lon: 11.5707915 }, // OSM way/219988747
        "leadership bilingual college": { lat: 3.8972921, lon: 11.5802150 }, // OSM node/13288662093
        "les archanges": { lat: 3.9367046, lon: 11.5844672 }, // OSM node/13288300662
        "les bambinos": { lat: 3.8193502, lon: 11.5402879 }, // OSM way/221900267
        "les bambis": { lat: 3.8465376, lon: 11.4950599 }, // OSM way/219833777
        "les champignons": { lat: 3.8476396, lon: 11.5543312 }, // OSM way/219988843
        "les champions international bilingual school": { lat: 3.9384268, lon: 11.5965946 }, // OSM node/13288300629
        "les colibris": { lat: 3.8225011, lon: 11.5015171 }, // OSM way/221650397
        "les colombes parfaites": { lat: 3.8754587, lon: 11.4839409 }, // OSM way/192810323
        "les debutants": { lat: 3.8613762, lon: 11.5598047 }, // OSM way/204121055
        "les lionceaux": { lat: 3.8709088, lon: 11.5673108 }, // OSM way/192827072
        "les mignons": { lat: 3.8658809, lon: 11.5464597 }, // OSM way/219956440
        "les mirades": { lat: 3.9472645, lon: 11.5861226 }, // OSM node/13288300657
        "les petits chaperons": { lat: 3.8687478, lon: 11.5073593 }, // OSM node/5777079986
        "les petits enfants": { lat: 3.8590592, lon: 11.5551229 }, // OSM way/219988834
        "les petits gédéons": { lat: 3.9038026, lon: 11.5142231 }, // OSM node/6339773440
        "les petits génies": { lat: 3.8034343, lon: 11.4847879 }, // OSM way/193572997
        "les petits élus": { lat: 3.8735578, lon: 11.5390117 }, // OSM way/192813452
        "les poissons": { lat: 3.8180386, lon: 11.4852730 }, // OSM way/221650398
        "les princes": { lat: 3.8565641, lon: 11.5227068 }, // OSM way/192853371
        "les reinettes": { lat: 3.8355098, lon: 11.4767824 }, // OSM way/217003054
        "les rossignols": { lat: 3.8196207, lon: 11.5081836 }, // OSM way/221650399
        "les samaritains": { lat: 3.8658789, lon: 11.5610144 }, // OSM way/192826997
        "les semences": { lat: 3.8321715, lon: 11.4726694 }, // OSM way/217003853
        "les tamariniers": { lat: 3.8428585, lon: 11.5391228 }, // OSM way/193503563
        "les étoiles": { lat: 3.8292949, lon: 11.4782781 }, // OSM way/221650400
        "lff": { lat: 3.8139451, lon: 11.4887768 }, // OSM way/193551957
        "light world mission anglo-saxon boarding college": { lat: 3.8136082, lon: 11.4657461 }, // OSM node/11931144968
        "linda et les anges": { lat: 3.7995839, lon: 11.4630908 }, // OSM node/10231599005
        "linda et les chatons": { lat: 3.8701287, lon: 11.4920712 }, // OSM way/219833748
        "luc bilingual nursery & primary school": { lat: 3.8704199, lon: 11.4826017 }, // OSM node/11455038633
        "luc bilingual nursery and primary": { lat: 3.8704050, lon: 11.4824866 }, // OSM node/11455000902
        "lycee de ngoa-ekele": { lat: 3.8586829, lon: 11.5061925 }, // OSM node/13241364174
        "lycee de nkolbisson": { lat: 3.8644047, lon: 11.4560574 }, // OSM node/7163280560
        "lycee technique charles atangana": { lat: 3.8886197, lon: 11.5157591 }, // OSM node/5754140521
        "lycée bilingue d'application": { lat: 3.8599732, lon: 11.5084040 }, // OSM way/188093396
        "lycée bilingue d'etoug-ebé": { lat: 3.8571455, lon: 11.4833751 }, // OSM way/219665307
        "lycée bilingue de nkoleton": { lat: 3.8898427, lon: 11.5190445 }, // OSM node/14073684192
        "lycée bilingue de yaoundé": { lat: 3.8812718, lon: 11.5516303 }, // OSM way/219988801
        "lycée bilingue d’ekorezok": { lat: 3.8863066, lon: 11.4584397 }, // OSM node/6375782385
        "lycée d'anguissa": { lat: 3.8639346, lon: 11.5401172 }, // OSM way/219956436
        "lycée d'ekounou": { lat: 3.8411241, lon: 11.5400526 }, // OSM way/191248685
        "lycée d'elig-essono": { lat: 3.8725079, lon: 11.5227195 }, // OSM way/191158148
        "lycée d'emana": { lat: 3.9214101, lon: 11.5070496 }, // OSM way/219833751
        "lycée de biyem-assi": { lat: 3.8446906, lon: 11.4941328 }, // OSM way/219833752
        "lycée de la cité verte": { lat: 3.8746099, lon: 11.4872266 }, // OSM way/236844356
        "lycée de mballa ii": { lat: 3.8987610, lon: 11.5253022 }, // OSM way/219836596
        "lycée de mendong": { lat: 3.8324215, lon: 11.4644912 }, // OSM way/205367069
        "lycée de mimboman": { lat: 3.8696289, lon: 11.5638767 }, // OSM way/219988802
        "lycée de ngoa-ekelle": { lat: 3.8586863, lon: 11.5060646 }, // OSM way/219833713
        "lycée de nkolmesseng": { lat: 3.8807341, lon: 11.5530214 }, // OSM way/832201609
        "lycée de nkolndongo": { lat: 3.8627402, lon: 11.5353011 }, // OSM way/192847819
        "lycée de nsam-efoulan": { lat: 3.8381021, lon: 11.5039779 }, // OSM way/219833749
        "lycée de tsinga": { lat: 3.8834314, lon: 11.5019056 }, // OSM way/219833754
        "lycée fustel de coulanges": { lat: 3.8766624, lon: 11.5162232 }, // OSM way/188699694
        "lycée général leclerc": { lat: 3.8564195, lon: 11.5071478 }, // OSM way/191158130
        "lycée technique d'ekounou": { lat: 3.8419044, lon: 11.5610601 }, // OSM way/205659732
        "lycée technique de nkolbisson (site 1)": { lat: 3.8663146, lon: 11.4567834 }, // OSM node/6768781385
        "lycée technique de nkolbisson (site 2)": { lat: 3.8665245, lon: 11.4559024 }, // OSM node/7163280559
        "lycée technique et industriel": { lat: 3.8633669, lon: 11.5061245 }, // OSM way/219833750
        "lycée technique yaoundé": { lat: 3.8663972, lon: 11.4570190 }, // OSM way/219665313
        "m.h": { lat: 3.8507585, lon: 11.5277443 }, // OSM way/198812052
        "maarif school of cameroon": { lat: 3.8934237, lon: 11.5097663 }, // OSM node/12278977914
        "magawati": { lat: 3.8149088, lon: 11.4889107 }, // OSM way/193541489
        "maison dola": { lat: 3.8440651, lon: 11.5337276 }, // OSM way/192880708
        "marie brigitte la blanche": { lat: 3.8065310, lon: 11.5021932 }, // OSM way/193573993
        "marie curie bilingual school (macabis)": { lat: 3.9205685, lon: 11.5907247 }, // OSM node/13288668519
        "marie immaculée": { lat: 3.8358384, lon: 11.4580124 }, // OSM way/219665320
        "marie-albert prestige": { lat: 3.8218955, lon: 11.5577085 }, // OSM node/11549320436
        "mario (site 1)": { lat: 3.8249002, lon: 11.4757615 }, // OSM node/5774855575
        "mario (site 2)": { lat: 3.8248360, lon: 11.4737332 }, // OSM way/221650402
        "markesco": { lat: 3.8332864, lon: 11.4786602 }, // OSM way/217004517
        "mat-hele's bilingual school": { lat: 3.9065444, lon: 11.5902511 }, // OSM node/13288662100
        "mbesombe bilingual school": { lat: 3.8406371, lon: 11.5523624 }, // OSM way/219988804
        "megaique": { lat: 3.8727178, lon: 11.5255031 }, // OSM node/6310582144
        "mes essos": { lat: 3.8836488, lon: 11.5502234 }, // OSM way/192777455
        "messie international school": { lat: 3.9485041, lon: 11.5122957 }, // OSM way/219458387
        "meugang kids": { lat: 3.9271424, lon: 11.5856697 }, // OSM node/13288668503
        "mevick bilingual grammar school": { lat: 3.8487148, lon: 11.4796733 }, // OSM way/219665323
        "mojas": { lat: 3.8745998, lon: 11.5383618 }, // OSM way/192816754
        "mtc language institute": { lat: 3.8338242, lon: 11.4859372 }, // OSM node/4241756444
        "nazarian": { lat: 3.8440638, lon: 11.4822871 }, // OSM way/192869571
        "new century institute learning": { lat: 3.9343491, lon: 11.5841135 }, // OSM node/13288300626
        "nival bilingual school": { lat: 3.9416005, lon: 11.5528677 }, // OSM node/11629866402
        "nkolfoulou maarif college": { lat: 3.9040741, lon: 11.5789448 }, // OSM node/13288668515
        "nps marvellous": { lat: 3.8601547, lon: 11.4588589 }, // OSM way/219665331
        "nursery primary school la fierte": { lat: 3.8428191, lon: 11.5607587 }, // OSM way/219988805
        "oba complex": { lat: 3.9230173, lon: 11.5431346 }, // OSM node/7174930951
        "ornee": { lat: 3.9237880, lon: 11.5483193 }, // OSM node/7174915597
        "our lady of victory catholic primary school": { lat: 3.8651145, lon: 11.5363088 }, // OSM way/198706284
        "pas à pas": { lat: 3.8078575, lon: 11.4782955 }, // OSM way/219568694
        "pi & ju international collège": { lat: 3.8452522, lon: 11.5636517 }, // OSM way/219988806
        "pi and ju école de l'avenir": { lat: 3.9198684, lon: 11.5306853 }, // OSM way/191994391
        "polytechnique tchokos": { lat: 3.9216335, lon: 11.5751794 }, // OSM node/13288662085
        "programme fourmi 2 de mvog-betsi": { lat: 3.8577304, lon: 11.4805427 }, // OSM way/192847098
        "quali": { lat: 3.8447720, lon: 11.4798003 }, // OSM way/192871448
        "queen's way bilingual school": { lat: 3.8848874, lon: 11.5520142 }, // OSM way/219988807
        "queensway international college": { lat: 3.8817294, lon: 11.5543163 }, // OSM node/7171344896
        "rosi et marina": { lat: 3.8673606, lon: 11.5629520 }, // OSM way/219988810
        "royal knowledge": { lat: 3.9443726, lon: 11.5750272 }, // OSM node/13288300640
        "rustel school a": { lat: 3.8533816, lon: 11.5320245 }, // OSM way/219956437
        "rustel school b": { lat: 3.8530496, lon: 11.5321452 }, // OSM way/192851237
        "ruth et ernesta humanity rutherne": { lat: 3.8757243, lon: 11.5870443 }, // OSM node/13282750179
        "saint joseph's anglophone primary school": { lat: 3.8660584, lon: 11.5336508 }, // OSM way/192826007
        "saint joseph's foundation school": { lat: 3.8240637, lon: 11.5311677 }, // OSM way/193535703
        "saint vicent pallotti de nlongkak": { lat: 3.8886192, lon: 11.5167554 }, // OSM way/219833756
        "saint-achille": { lat: 3.8177372, lon: 11.4758849 }, // OSM node/5774772439
        "saint-agnès": { lat: 3.8009425, lon: 11.4903302 }, // OSM way/219571047
        "saint-albert": { lat: 3.8116420, lon: 11.5302345 }, // OSM node/13248627913
        "saint-joseph": { lat: 3.8445766, lon: 11.5086820 }, // OSM way/219833757
        "sainte-hélène": { lat: 3.8676504, lon: 11.5311698 }, // OSM way/192827668
        "saints mary and juliana bilingual school": { lat: 3.9586401, lon: 11.5888502 }, // OSM node/13288300681
        "salina douma": { lat: 3.8633369, lon: 11.5359866 }, // OSM way/192846663
        "sanaam bilingual great school": { lat: 3.9159820, lon: 11.5844637 }, // OSM node/13288668513
        "sar/sm d'application de soa": { lat: 3.9221135, lon: 11.5948433 }, // OSM node/13288668507
        "school complexe": { lat: 3.9163485, lon: 11.5721670 }, // OSM node/13288668508
        "scolastical shmd dengoya i": { lat: 3.9545670, lon: 11.4558970 }, // OSM node/1067272369
        "siantou technique": { lat: 3.8547894, lon: 11.5249578 }, // OSM way/192854517
        "sidifel": { lat: 3.8643021, lon: 11.5694772 }, // OSM node/13231955701
        "simosia": { lat: 3.8624499, lon: 11.5740190 }, // OSM node/11459806722
        "société internationale de linguistique": { lat: 3.8183061, lon: 11.5219166 }, // OSM way/221650406
        "solidarité technologie": { lat: 3.8049278, lon: 11.5313326 }, // OSM way/193566372
        "st emmanuel bilingual nursery and primary school": { lat: 3.9233792, lon: 11.5219432 }, // OSM node/5933156788
        "st marie primary school": { lat: 3.8034240, lon: 11.4904217 }, // OSM node/10538843809
        "st mary primary and nursery school": { lat: 3.8031460, lon: 11.4904501 }, // OSM node/4413539591
        "st stephen high school": { lat: 3.8028769, lon: 11.4880939 }, // OSM node/4396467693
        "sta anne": { lat: 3.7955022, lon: 11.5207930 }, // OSM way/193577001
        "standar d'infants bilingual": { lat: 3.8814817, lon: 11.5478801 }, // OSM way/192783165
        "steb's": { lat: 3.8097767, lon: 11.5278099 }, // OSM way/193555960
        "success vision bilingual school": { lat: 3.8442792, lon: 11.5431292 }, // OSM way/192872840
        "tcheb's enieg et école d'application": { lat: 3.8285720, lon: 11.5429591 }, // OSM way/221900268
        "tgcr": { lat: 3.8113536, lon: 11.4660310 }, // OSM node/11402801126
        "the vine international school": { lat: 3.8914377, lon: 11.5120418 }, // OSM node/6339822675
        "théologal saint-augustin": { lat: 3.9009055, lon: 11.4540690 }, // OSM way/219665336
        "ucac école des sciences infiermers": { lat: 3.8703655, lon: 11.5133272 }, // OSM node/6308090942
        "united nations international school": { lat: 3.9256495, lon: 11.5201802 }, // OSM node/5933156685
        "vfs tasheel": { lat: 3.8994889, lon: 11.5077053 }, // OSM node/6425943783
        "vista academic center": { lat: 3.8886382, lon: 11.4522526 }, // OSM way/192728616
        "we care": { lat: 3.8186065, lon: 11.4916679 }, // OSM way/193542804
        "windmill bilingual school": { lat: 3.8726914, lon: 11.5821569 }, // OSM node/13282750162
        "école américaine de yaoundé": { lat: 3.8649171, lon: 11.5046916 }, // OSM way/191158952
        "école azobe": { lat: 3.8438484, lon: 11.5053383 }, // OSM node/11420679541
        "école bilingue des savoirs": { lat: 3.7991900, lon: 11.5268609 }, // OSM way/193579844
        "école bilingue les enfants courageux": { lat: 3.8247450, lon: 11.5486318 }, // OSM way/193533415
        "école bilingue les rois mages": { lat: 3.9487655, lon: 11.5131164 }, // OSM way/219458367
        "école bilingue racines et ailes du savoir": { lat: 3.8533757, lon: 11.5251689 }, // OSM way/192850954
        "école catholique de kong": { lat: 3.8801925, lon: 11.5492889 }, // OSM way/219988825
        "école catholique de ngoya": { lat: 3.9612922, lon: 11.4519203 }, // OSM node/1067272439
        "école catholique maternelle": { lat: 3.8887556, lon: 11.5168919 }, // OSM node/6339741332
        "école catholique saint-marc": { lat: 3.9688443, lon: 11.5947135 }, // OSM way/295983726
        "école catholique sainte famille de nkoa-ayos": { lat: 3.8441205, lon: 11.5449678 }, // OSM way/191248677
        "école cbec mballa v": { lat: 3.8978306, lon: 11.5352119 }, // OSM way/219956441
        "école d'infirmiers et techniciens médico-sanitaires": { lat: 3.8726987, lon: 11.5089825 }, // OSM way/219833864
        "école de music nsimeyong": { lat: 3.8196923, lon: 11.5158337 }, // OSM node/7205824645
        "école ecofru": { lat: 3.8465763, lon: 11.5458397 }, // OSM way/219956442
        "école enchantée": { lat: 3.7806638, lon: 11.5246230 }, // OSM way/219567495
        "école epc djoungolo": { lat: 3.8823077, lon: 11.5206538 }, // OSM way/219833781
        "école internationale le flamboyant": { lat: 3.8935361, lon: 11.5160832 }, // OSM node/6339768670
        "école la source": { lat: 3.8029106, lon: 11.5347180 }, // OSM way/221900271
        "école les oisillons": { lat: 3.8604045, lon: 11.4831156 }, // OSM way/219665443
        "école maternalle publique et etoa-maki": { lat: 3.8795248, lon: 11.5301119 }, // OSM way/192775216
        "école maternel et primaire bilingue st.marry et rita et collège bilingue ayungha": { lat: 3.9130026, lon: 11.5456152 }, // OSM node/7174911085
        "école maternelle 1": { lat: 3.8557881, lon: 11.5279981 }, // OSM way/192851016
        "école maternelle 2": { lat: 3.8554954, lon: 11.5281903 }, // OSM way/192851708
        "école maternelle annexe": { lat: 3.8808453, lon: 11.5120520 }, // OSM way/192779091
        "école maternelle bilingue epc": { lat: 3.8805586, lon: 11.5225725 }, // OSM way/219833782
        "école maternelle bilingue les rois mages": { lat: 3.9489124, lon: 11.5139105 }, // OSM way/219458370
        "école maternelle bilingue les stephanois": { lat: 3.8580669, lon: 11.4933961 }, // OSM way/192847204
        "école maternelle catholique": { lat: 3.8295726, lon: 11.5459874 }, // OSM way/193525609
        "école maternelle d'ekorezok": { lat: 3.8854061, lon: 11.4575179 }, // OSM way/192730889
        "école maternelle de la gendarmerie nationale": { lat: 3.8678674, lon: 11.5002944 }, // OSM node/5777000988
        "école maternelle de messa": { lat: 3.8733551, lon: 11.5057253 }, // OSM way/219833787
        "école maternelle de mvog-betsi": { lat: 3.8641243, lon: 11.4848965 }, // OSM way/219665418
        "école maternelle des sources": { lat: 3.8815766, lon: 11.4889302 }, // OSM way/219833790
        "école maternelle essos ii": { lat: 3.8773279, lon: 11.5457503 }, // OSM way/219956445
        "école maternelle et primaire": { lat: 3.8672619, lon: 11.5231509 }, // OSM way/219833792
        "école maternelle et primaire bilingue": { lat: 3.8956730, lon: 11.5533811 }, // OSM node/4375584642
        "école maternelle et primaire bilingue bonne fois": { lat: 3.8009703, lon: 11.4654458 }, // OSM node/10231599004
        "école maternelle et primaire frères et sœurs": { lat: 3.8314691, lon: 11.5573173 }, // OSM way/193517399
        "école maternelle et primaire la plume d'or": { lat: 3.8921183, lon: 11.5616855 }, // OSM way/192728355
        "école maternelle et primaire noula": { lat: 3.8275068, lon: 11.5495920 }, // OSM node/13233600615
        "école maternelle notre-dame du lac": { lat: 3.8701634, lon: 11.5074693 }, // OSM node/5777072969
        "école maternelle notre-dame du rosaire": { lat: 3.8779946, lon: 11.4793345 }, // OSM way/192812786
        "école maternelle oyom-abang": { lat: 3.8839183, lon: 11.4659366 }, // OSM way/219665415
        "école maternelle publique": { lat: 3.8751169, lon: 11.5211320 }, // OSM way/219833785
        "école maternelle sainte-marthe de nkol messeng": { lat: 3.8894153, lon: 11.5680700 }, // OSM way/219988828
        "école maternelle tsinga-oliga": { lat: 3.8920563, lon: 11.4965863 }, // OSM way/219833786
        "école maternielle sainte catherine": { lat: 3.9200598, lon: 11.5272213 }, // OSM way/219833795
        "école notre-dame de fatima de ngoulmekong": { lat: 3.9065882, lon: 11.5692693 }, // OSM way/219988831
        "école primaire bilingue intégrée louis braille": { lat: 3.8293141, lon: 11.5385921 }, // OSM way/193530405
        "école primaire camp bove": { lat: 3.8709007, lon: 11.5123200 }, // OSM way/219833867
        "école primaire catholique": { lat: 3.8663797, lon: 11.5333641 }, // OSM way/219956447
        "école primaire catholique notre-dame": { lat: 3.8427925, lon: 11.5083660 }, // OSM way/193505751
        "école primaire catholique saint aloys etoudi": { lat: 3.9169929, lon: 11.5254872 }, // OSM way/219833797
        "école primaire catholique sainte-thérèse": { lat: 3.8577396, lon: 11.5629103 }, // OSM way/219988832
        "école primaire et maternelle bilingue les lapereaux": { lat: 3.8644340, lon: 11.4991796 }, // OSM node/4460848817
        "école primaire et maternelle catholique": { lat: 3.8768848, lon: 11.5101684 }, // OSM way/219833803
        "école primaire et maternelle de la retraite": { lat: 3.8750982, lon: 11.5143934 }, // OSM node/6308029366
        "école primaire les papillons": { lat: 3.8599787, lon: 11.5311587 }, // OSM relation/2908610
        "école primaire les pépites d’or": { lat: 3.8404520, lon: 11.5935890 }, // OSM node/7178909585
        "école primaire sainte thérèse": { lat: 3.8646186, lon: 11.5224065 }, // OSM node/6310583434
        "école primaire sainte thérèse de mballa4": { lat: 3.9016075, lon: 11.5334136 }, // OSM node/9318288917
        "école primarie et maternelle les cherubins": { lat: 3.8792709, lon: 11.5186708 }, // OSM way/219833809
        "école privée bilingue marie albert": { lat: 3.8477043, lon: 11.5606499 }, // OSM way/219988835
        "école privée la madone": { lat: 3.8445479, lon: 11.5405389 }, // OSM way/219988837
        "école publique": { lat: 3.8271812, lon: 11.4803707 }, // OSM way/221650413
        "école publique bilingue mballa iv": { lat: 3.9039974, lon: 11.5353285 }, // OSM way/219956449
        "école publique d'efoulan": { lat: 3.8311858, lon: 11.5054327 }, // OSM way/221650416
        "école publique d'ekié": { lat: 3.8319566, lon: 11.5438067 }, // OSM way/193529064
        "école publique d'ekoudou": { lat: 3.8782816, lon: 11.5079958 }, // OSM way/219833828
        "école publique d'ekoumdoum": { lat: 3.8172758, lon: 11.5408108 }, // OSM way/221359098
        "école publique d'essos": { lat: 3.8746702, lon: 11.5459967 }, // OSM way/219956450
        "école publique d'etoug-ebe": { lat: 3.8427210, lon: 11.4583124 }, // OSM node/5775377539
        "école publique d'obobogo": { lat: 3.8251599, lon: 11.5006091 }, // OSM way/221650420
        "école publique d'olembé ii": { lat: 3.9523273, lon: 11.5311666 }, // OSM way/236881631
        "école publique d'olezoa": { lat: 3.8479854, lon: 11.5155459 }, // OSM way/219833833
        "école publique de biyemassi i": { lat: 3.8421633, lon: 11.4868091 }, // OSM way/219833842
        "école publique de la cité verte": { lat: 3.8748018, lon: 11.4905225 }, // OSM way/236845793
        "école publique de la gendarmerie nationale": { lat: 3.8674499, lon: 11.4995272 }, // OSM node/5777000989
        "école publique de mendong": { lat: 3.8360046, lon: 11.4682970 }, // OSM way/219414245
        "école publique de meyo": { lat: 3.7803745, lon: 11.5033530 }, // OSM way/219567736
        "école publique de mimboman": { lat: 3.8694574, lon: 11.5598787 }, // OSM way/219988839
        "école publique de mvog-betsi": { lat: 3.8635845, lon: 11.4842031 }, // OSM way/219665436
        "école publique de ngousso": { lat: 3.9044251, lon: 11.5424654 }, // OSM way/219956451
        "école publique de nkol messeng": { lat: 3.8864902, lon: 11.5681360 }, // OSM way/219988840
        "école publique de tsinga village": { lat: 3.9356499, lon: 11.5535335 }, // OSM way/219451000
        "école publique du centre": { lat: 3.8613466, lon: 11.5183974 }, // OSM way/219833851
        "école publique du plateau": { lat: 3.8572497, lon: 11.5047530 }, // OSM way/219833854
        "école publique du quartier fouda": { lat: 3.8764010, lon: 11.5336958 }, // OSM way/192813809
        "école publique départementale de melen iii": { lat: 3.8622684, lon: 11.5059309 }, // OSM way/219833818
        "école publique etoa": { lat: 3.7838792, lon: 11.4779869 }, // OSM node/2287145526
        "école publique francophone de bastos": { lat: 3.8976464, lon: 11.5064659 }, // OSM way/219833836
        "école publique fébé": { lat: 3.9139775, lon: 11.4809733 }, // OSM way/219665424
        "école publique les sources": { lat: 3.8810980, lon: 11.4910589 }, // OSM way/219833857
        "école publique ngoulmekong": { lat: 3.9058562, lon: 11.5655555 }, // OSM way/219988838
        "école publique tsinga-oliga": { lat: 3.8925506, lon: 11.4963354 }, // OSM way/219833825
        "école rosette": { lat: 3.8509282, lon: 11.5585794 }, // OSM way/219988841
        "école sacré-coeur": { lat: 3.8745453, lon: 11.4950849 }, // OSM way/219833858
        "école saint-achille": { lat: 3.8324683, lon: 11.4693512 }, // OSM way/217002938
        "école saint-esprit d'abobo": { lat: 3.8793106, lon: 11.4789130 }, // OSM way/219665440
        "école saint-pierre et saint-paul": { lat: 3.7960490, lon: 11.5207786 }, // OSM way/219569067
        "école saint-vincent de paul": { lat: 3.8914961, lon: 11.4678657 }, // OSM way/192736445
        "école sainte-cathérine": { lat: 3.9187203, lon: 11.5280199 }, // OSM way/219833861
        "écoles maternelles": { lat: 3.8418230, lon: 11.4866081 }, // OSM way/219833871
        "écoles maternelles 1 et 2": { lat: 3.8423664, lon: 11.5327826 }, // OSM node/13253097877
        "écoles maternelles de mendong": { lat: 3.8351069, lon: 11.4676280 }, // OSM way/219665447
        "écoles publiques de biyemassi ii": { lat: 3.8469343, lon: 11.4902758 }, // OSM way/219833877
        "écoles publiques de mimboman i": { lat: 3.8746142, lon: 11.5595792 }, // OSM way/219988844
        "écoles publiques de nkolbisson": { lat: 3.8749790, lon: 11.4538582 }, // OSM way/219665450
        "écoles publiques de nkolndongo": { lat: 3.8553426, lon: 11.5277135 }, // OSM way/191248679
        "écoles publiques de nkolndongo mbida": { lat: 3.8617812, lon: 11.5353473 }, // OSM way/219956454
        "écoles publiques de nkondengui": { lat: 3.8563764, lon: 11.5431493 }, // OSM way/191248675
        "écoles publiques et etoa-maki groupe i et ii": { lat: 3.8798557, lon: 11.5297887 }, // OSM way/219956455
        "écoles publiques mfandena ii": { lat: 3.8834574, lon: 11.5394651 }, // OSM way/198537774
        // --- COLLÈGES (105 lieux) ---
        "\\\"faculty of arts, letters and social sciences\\\"": { lat: 3.8568190, lon: 11.5014122 }, // OSM node/7545604970
        "\\\"solutions internationale( cours d'anglais, allemand et espagnol)\\\"": { lat: 3.8857790, lon: 11.5367496 }, // OSM node/7162427171
        "academic school of excellence": { lat: 3.8979732, lon: 11.5083273 }, // OSM way/192687932
        "academie de foot": { lat: 3.9024265, lon: 11.5469172 }, // OSM node/7163182224
        "académie football nyom 2": { lat: 3.8918074, lon: 11.5470298 }, // OSM node/7162512784
        "amour divin et solidarité": { lat: 3.8783977, lon: 11.5499856 }, // OSM node/7162469771
        "angèle formation couture rapide": { lat: 3.8970462, lon: 11.4555569 }, // OSM node/7153507544
        "block nb": { lat: 3.8577235, lon: 11.4998129 }, // OSM node/7545577379
        "caaf formation": { lat: 3.8787717, lon: 11.5487102 }, // OSM node/7162487688
        "cef intel": { lat: 3.9012571, lon: 11.5453354 }, // OSM node/7163168318
        "ceforah": { lat: 3.8787416, lon: 11.5484393 }, // OSM node/7162487310
        "cefradima": { lat: 3.8837666, lon: 11.5512054 }, // OSM node/7162448859
        "centre d alphabétisation multi-fonctionnelle": { lat: 3.9071044, lon: 11.5652440 }, // OSM node/7174446347
        "centre d'accompagnement des retraites & préretraites": { lat: 3.8831999, lon: 11.5357277 }, // OSM node/7162488579
        "centre d'alphabétisation multifonctionnel vision nouvelle camf-vino": { lat: 3.9141352, lon: 11.5452294 }, // OSM node/7174483296
        "centre d'éducation populaire et d'animation pour le développement": { lat: 3.8638626, lon: 11.5323649 }, // OSM node/7162162922
        "centre de formation les teachers du web": { lat: 3.8365094, lon: 11.4780205 }, // OSM node/6598271297
        "centre de formation multifonctionnel": { lat: 3.8924309, lon: 11.5680376 }, // OSM node/7162543462
        "centre de formation professionnel": { lat: 3.8932716, lon: 11.5106947 }, // OSM node/6339835409
        "centre de formation professionnel des metiers d'esthétique et de la coifurecoifure paradis du bien etre": { lat: 3.8930199, lon: 11.5094825 }, // OSM node/6339878099
        "centre de formation professionnelle en conduite automobile": { lat: 3.8988908, lon: 11.5686873 }, // OSM node/7162529699
        "centre de formation professionnelle maranatha": { lat: 3.8755176, lon: 11.5418753 }, // OSM node/7162201995
        "centre des arts martiaux": { lat: 3.8932792, lon: 11.5479036 }, // OSM node/7162501034
        "collège bilingue shakespeare": { lat: 3.8618126, lon: 11.5721508 }, // OSM node/11459698869
        "collège fleming": { lat: 3.8400950, lon: 11.4808648 }, // OSM way/219665236
        "collège maarif nkolfoulou": { lat: 3.9040755, lon: 11.5789428 }, // OSM node/13101196906
        "covicom": { lat: 3.8488349, lon: 11.4953700 }, // OSM way/192878188
        "dag-iist sarl": { lat: 3.8739568, lon: 11.5451094 }, // OSM node/7162176461
        "dialog": { lat: 3.8728349, lon: 11.5405469 }, // OSM node/7162191502
        "département d'iinformatique et de mathématiques": { lat: 3.8589405, lon: 11.4999872 }, // OSM node/7545656983
        "ecole de formation": { lat: 3.8461261, lon: 11.4944444 }, // OSM way/192875409
        "ecole des métiers de la santé": { lat: 3.8456808, lon: 11.4957035 }, // OSM way/436082208
        "ecole publique de nkomo": { lat: 3.8432889, lon: 11.5520983 }, // OSM way/191248681
        "ecolia labs": { lat: 3.8773300, lon: 11.5496658 }, // OSM node/7162179367
        "eiforces école internationale des forces de sécurité": { lat: 3.9053909, lon: 11.5436771 }, // OSM node/7150739213
        "enieg la gaieté": { lat: 3.8804545, lon: 11.5136996 }, // OSM node/6339722187
        "essfar": { lat: 3.8892832, lon: 11.5371834 }, // OSM node/7162519590
        "esther'a": { lat: 3.8731955, lon: 11.5340942 }, // OSM node/7162190736
        "expertise & conseils en assurance (exca)": { lat: 3.8667688, lon: 11.5299878 }, // OSM node/7162191488
        "faculty of sciences": { lat: 3.8584024, lon: 11.5008476 }, // OSM node/2040111855
        "faculté des sciences économiques et de gestion": { lat: 3.8580654, lon: 11.4984912 }, // OSM node/7545658460
        "filo educati raisonnement et créativité": { lat: 3.8804155, lon: 11.5364157 }, // OSM node/7162493317
        "fondation médical de la paix institut de formation st paul": { lat: 3.8970604, lon: 11.5506046 }, // OSM node/7162528967
        "geo-mesure sarl": { lat: 3.8879546, lon: 11.5432110 }, // OSM node/7162469238
        "geovectoris": { lat: 3.8915375, lon: 11.5126788 }, // OSM node/6339822676
        "ginotech": { lat: 3.8741876, lon: 11.4521226 }, // OSM node/7153517724
        "globtech (site 1)": { lat: 3.8777746, lon: 11.5487599 }, // OSM node/7162438740
        "globtech (site 2)": { lat: 3.8786155, lon: 11.5500346 }, // OSM node/7162468612
        "groupe cefor hôtellerie": { lat: 3.8632819, lon: 11.5271687 }, // OSM node/7162189395
        "i.f.o.r.d.": { lat: 3.8587485, lon: 11.4983283 }, // OSM node/7545656980
        "ift fun": { lat: 3.8897014, lon: 11.5405034 }, // OSM node/7162499034
        "inades": { lat: 3.8937448, lon: 11.5484487 }, // OSM node/7162510660
        "indexnovasarl": { lat: 3.8623409, lon: 11.5253224 }, // OSM node/7162167979
        "institut africain d'informatique": { lat: 3.8138352, lon: 11.5585231 }, // OSM way/455178620
        "institut de beauté clairchamp ecole de formation professionnelle": { lat: 3.9036795, lon: 11.5452106 }, // OSM node/7163173836
        "institut de culture et des langues de yaoundé ( icly)": { lat: 3.8900600, lon: 11.5418807 }, // OSM node/7162521873
        "institut de formation professionnelle matt fashion": { lat: 3.8631929, lon: 11.5262675 }, // OSM node/7162179860
        "institut florida formation (iff)": { lat: 3.8887092, lon: 11.5378118 }, // OSM node/7162481980
        "institut international d'agriculture tropicale": { lat: 3.8641802, lon: 11.4625059 }, // OSM relation/11547219
        "institut international des assurances": { lat: 3.8865999, lon: 11.5487766 }, // OSM node/7162467273
        "institut mbé": { lat: 3.8412915, lon: 11.5517036 }, // OSM way/219988795
        "institut moderne mbassi": { lat: 3.9400671, lon: 11.5180444 }, // OSM node/11975446902
        "institut national de la jeunesse et des sports": { lat: 3.8570157, lon: 11.5050523 }, // OSM way/219833741
        "institut professionnelle polyvalent ngomma.com": { lat: 3.9304603, lon: 11.5425700 }, // OSM node/7163219964
        "institut rené philombe": { lat: 3.8527280, lon: 11.5534552 }, // OSM way/219988797
        "institut régional direction services management": { lat: 3.8879165, lon: 11.5425257 }, // OSM node/7162500863
        "institut saint jean campus etôk kôss": { lat: 3.8092802, lon: 11.4689894 }, // OSM way/905908224
        "institut samba": { lat: 3.8675083, lon: 11.5300784 }, // OSM way/199127793
        "institut supérieur de traduction d’interprétation et de communication": { lat: 3.8703524, lon: 11.4793683 }, // OSM node/11455044387
        "institut supérieur jimit (isj)": { lat: 3.8584435, lon: 11.5048047 }, // OSM way/192847347
        "institut supérieure des sciences": { lat: 3.8453707, lon: 11.4955494 }, // OSM way/222102610
        "institut technique de formation en agriculture et en élevage": { lat: 3.8907209, lon: 11.4686295 }, // OSM node/7153522537
        "institut tyranus (site 1)": { lat: 3.8681202, lon: 11.5319649 }, // OSM node/7162181009
        "institut tyranus (site 2)": { lat: 3.8566083, lon: 11.5045721 }, // OSM node/10235838836
        "institute mode'tta": { lat: 3.8724221, lon: 11.5238710 }, // OSM node/6310583588
        "instiut supérieur de technologie appliquée et de gestion": { lat: 3.8356149, lon: 11.4944515 }, // OSM way/193511043
        "istg-ac maaron": { lat: 3.8708900, lon: 11.5314496 }, // OSM node/7162186512
        "la fierté": { lat: 3.8464573, lon: 11.5660963 }, // OSM node/13596659881
        "laboratoire de chimie": { lat: 3.8579771, lon: 11.5002099 }, // OSM node/7544917238
        "ltiby/gbthsy": { lat: 3.8621701, lon: 11.5068925 }, // OSM way/735286756
        "mba .bessaye mben": { lat: 3.8842898, lon: 11.5515611 }, // OSM node/7162499449
        "ndum la siporah": { lat: 3.8598113, lon: 11.5216079 }, // OSM node/7162159777
        "paul momo": { lat: 3.8122731, lon: 11.4911376 }, // OSM node/11530148877
        "pk fokam institute of excellence": { lat: 3.9273561, lon: 11.5220382 }, // OSM node/2283406714
        "powerbache": { lat: 3.8459169, lon: 11.4928725 }, // OSM way/192876129
        "pro mill cameroun": { lat: 3.8750915, lon: 11.5439171 }, // OSM node/7162186766
        "pro-security academy": { lat: 3.8801840, lon: 11.5468320 }, // OSM node/7162448858
        "rain forest international school": { lat: 3.8014027, lon: 11.5548934 }, // OSM way/351881359
        "rosy center": { lat: 3.8756956, lon: 11.5402452 }, // OSM node/7162181424
        "science laboratory": { lat: 3.8590041, lon: 11.4992818 }, // OSM node/7545656984
        "st leandro": { lat: 3.8717310, lon: 11.4921386 }, // OSM node/11422690988
        "startup academy": { lat: 3.8683437, lon: 11.5275604 }, // OSM node/7162190908
        "strongman and plurial sport academy": { lat: 3.8996648, lon: 11.5427651 }, // OSM node/7163141018
        "technologie appliquées annexe de l'espérance": { lat: 3.8918047, lon: 11.5653580 }, // OSM node/7162549774
        "telec": { lat: 3.8727486, lon: 11.4614855 }, // OSM node/7153517723
        "telec formation": { lat: 3.8759846, lon: 11.5452911 }, // OSM node/7162195527
        "tw micronics": { lat: 3.8877071, lon: 11.5419276 }, // OSM node/7162506048
        "yes cameroon": { lat: 3.8721187, lon: 11.5360204 }, // OSM node/7162186310
        "ysem": { lat: 3.8151783, lon: 11.4929158 }, // OSM node/13172748384
        "école de football ramassa espoir": { lat: 3.8819892, lon: 11.4801047 }, // OSM node/7153520754
        "école de la gendamerie national camp yeyap": { lat: 3.8689699, lon: 11.5020874 }, // OSM node/5777000971
        "école nationale supérieure de police": { lat: 3.8798096, lon: 11.5108819 }, // OSM way/205403609
        "école nationale supérieure des postes et télécommunications": { lat: 3.8504957, lon: 11.4989216 }, // OSM way/237001050
        "école privé de formation en kinésithérapie de yaoundé": { lat: 3.8886366, lon: 11.5377977 }, // OSM node/7162510078
        "école publique de la gendarmerie": { lat: 3.8588591, lon: 11.4889263 }, // OSM way/219833847
        // --- UNIVERSITÉS ET GRANDES ÉCOLES (45 lieux) ---
        "\\\"radio campus, la voix de l'emergence, antenne de soa\\\"": { lat: 3.9653111, lon: 11.5920198 }, // OSM way/292705415
        "agence universitaire de la francophonie": { lat: 3.8577751, lon: 11.5071028 }, // OSM way/353842836
        "ce ce psa": { lat: 3.8756068, lon: 11.5451287 }, // OSM node/7174513073
        "centre de formation professionnelle paramédical de ngousso": { lat: 3.8995424, lon: 11.5520610 }, // OSM node/7174526082
        "départements sociologie et histoire": { lat: 3.8578584, lon: 11.5069240 }, // OSM way/192842322
        "ecole supérieur de commerce et de gestion des entreprises": { lat: 3.9015125, lon: 11.5474394 }, // OSM way/192020602
        "esig complexe universitaire siantou": { lat: 3.8486368, lon: 11.5646352 }, // OSM way/219988777
        "faculté de médecine": { lat: 3.8625260, lon: 11.4958616 }, // OSM relation/2907143
        "golden university institute": { lat: 3.8837343, lon: 11.5639358 }, // OSM node/13374611235
        "he-gtd": { lat: 3.8802408, lon: 11.5498115 }, // OSM way/192783742
        "ifpbi-caard": { lat: 3.8448150, lon: 11.4923203 }, // OSM node/11847106469
        "institut cheikh anta diop": { lat: 3.8716584, lon: 11.4702432 }, // OSM way/192821735
        "institut de management et de marketing superieur de commerce cameroun": { lat: 3.8686352, lon: 11.5294750 }, // OSM way/763391920
        "institut matamfen": { lat: 3.8829134, lon: 11.5192775 }, // OSM way/219836594
        "institut superieur de chimie et de": { lat: 3.8873942, lon: 11.5040220 }, // OSM way/193965520
        "institut supérieur de l'image et du son(isis)": { lat: 3.8620154, lon: 11.5236223 }, // OSM way/763383468
        "institut supérieur de management et des technologies industrielles": { lat: 3.8832335, lon: 11.5427041 }, // OSM way/802940542
        "institut supérieur de technologie médical": { lat: 3.9528604, lon: 11.5093369 }, // OSM way/977979721
        "institut supérieur issba": { lat: 3.8807294, lon: 11.5375095 }, // OSM way/802947627
        "institut supérieur ndongo melingui": { lat: 3.8762525, lon: 11.4830129 }, // OSM way/192812278
        "institut universitaire des science et de management": { lat: 3.8867073, lon: 11.5116066 }, // OSM way/802870531
        "institut universitaire international": { lat: 3.8856671, lon: 11.5361557 }, // OSM node/7174532869
        "institut universitaire iues/insam": { lat: 3.8789576, lon: 11.5417505 }, // OSM way/802940541
        "institut universitaire royal deumaga": { lat: 3.8813675, lon: 11.5387924 }, // OSM node/7174516076
        "institut universitaire siantou - campus de coron": { lat: 3.8450932, lon: 11.5204358 }, // OSM way/219833711
        "intel": { lat: 3.9013919, lon: 11.5453335 }, // OSM way/763280048
        "istag": { lat: 3.8881292, lon: 11.5413868 }, // OSM node/7174509465
        "iusty institutions universitaire des sciences et technologies de yaoundé": { lat: 3.8864584, lon: 11.5341888 }, // OSM node/7174539002
        "kelden university": { lat: 3.8391590, lon: 11.4987239 }, // OSM node/13720360027
        "presses de l'iric": { lat: 3.8545046, lon: 11.4915489 }, // OSM way/1133325631
        "salle des cours magistraux 1": { lat: 3.9662248, lon: 11.5931022 }, // OSM way/292702282
        "supptic": { lat: 3.8513001, lon: 11.4996201 }, // OSM node/11933024436
        "universite protestante d'afrique": { lat: 3.8773319, lon: 11.5220870 }, // OSM way/192814206
        "université catholique d'afrique centrale": { lat: 3.8439781, lon: 11.5212039 }, // OSM way/188147076
        "université de soa": { lat: 3.9666857, lon: 11.5931509 }, // OSM way/292702274
        "université de yaoundé 1": { lat: 3.8564880, lon: 11.5037063 }, // OSM node/11752578993
        "université de yaoundé 2 - soa": { lat: 3.9647368, lon: 11.5880135 }, // OSM way/195414251
        "université de yaoundé i": { lat: 3.8566837, lon: 11.4996487 }, // OSM way/188072747
        "université protestante d'afrique centrale (upac)": { lat: 3.8783174, lon: 11.5225408 }, // OSM node/13834765345
        "université yaoundé sud joseph ndi samba": { lat: 3.8121260, lon: 11.5224851 }, // OSM way/191232426
        "yaoundé 1": { lat: 3.8556367, lon: 11.5012149 }, // OSM node/12100710269
        "école nationale supérieure des travaux publics": { lat: 3.8696715, lon: 11.4961814 }, // OSM relation/17428694
        "école nationale supérieure polytechnique": { lat: 3.8624188, lon: 11.4999825 }, // OSM way/191158953
        "école normale d'instituteurs de l'enseignement general(viva education)": { lat: 3.9022127, lon: 11.5613222 }, // OSM way/761934170
        "école normale supérieure": { lat: 3.8609372, lon: 11.5097410 }, // OSM node/1987163108
        // --- FORMATION PROFESSIONNELLE ET SPÉCIALISÉE (6 lieux) ---
        "ecole des langues": { lat: 3.7995572, lon: 11.4640161 }, // OSM node/10231599006
        "citis formation": { lat: 3.8571013, lon: 11.5042473 }, // OSM node/10235856081
        "innovatech association": { lat: 3.8528778, lon: 11.4990120 }, // OSM node/11932960545
        "institut de formation medico-sanitaire de ngoya": { lat: 3.9633868, lon: 11.4514918 }, // OSM node/1067272542
        "jfn center": { lat: 3.8823431, lon: 11.5165304 }, // OSM node/13006257796
        "la cifa-ngoya": { lat: 3.9637000, lon: 11.4524433 }, // OSM node/12718783158
        // --- HÔPITAUX, CLINIQUES ET SERVICES DE SANTÉ (240 lieux) ---
        "\\\"centre de santé \\\"\\\"le polyvalent\\\"\\\"\\\"": { lat: 3.8367417, lon: 11.4730161 }, // OSM way/192857169
        "\\\"centre medical mere-enfants\\\"\\\"anaco\\\"\\\"\\\"": { lat: 3.8428049, lon: 11.4773147 }, // OSM node/7230053894
        "\\\"clinique \\\"\\\"doh's\\\"\\\"diagnostic\\\"": { lat: 3.8428036, lon: 11.4772520 }, // OSM node/7230091398
        "\\\"exact( laboratoire, consultation, radiographie, échographie )\\\"": { lat: 3.8806093, lon: 11.5399057 }, // OSM node/7166000695
        "abe": { lat: 3.8824412, lon: 11.5205968 }, // OSM node/7171631844
        "benoit menni": { lat: 3.8388724, lon: 11.5042469 }, // OSM way/219157313
        "cabinet de soins": { lat: 3.8528744, lon: 11.5027928 }, // OSM node/11411616571
        "cabinet medical luceole": { lat: 3.8854902, lon: 11.4715110 }, // OSM way/761532083
        "camp yeyap 2": { lat: 3.8698391, lon: 11.5028930 }, // OSM node/2284209683
        "cap santé. centre medico-chirurgical": { lat: 3.8800211, lon: 11.5390568 }, // OSM node/7166000697
        "centre d'accueil agojfida": { lat: 3.8433068, lon: 11.4624451 }, // OSM way/192860585
        "centre de la mère et de l'enfant": { lat: 3.8827795, lon: 11.5170196 }, // OSM way/219203272
        "centre de sante": { lat: 3.8756574, lon: 11.5867561 }, // OSM node/13276294282
        "centre de sante de ngoya i": { lat: 3.9622177, lon: 11.4521681 }, // OSM way/786136255
        "centre de sante gisaprof": { lat: 3.9313418, lon: 11.5442847 }, // OSM way/191805242
        "centre de sante la gloire de dieu": { lat: 3.8803881, lon: 11.5554647 }, // OSM node/7163412436
        "centre de sante la paix": { lat: 3.8915906, lon: 11.5584621 }, // OSM node/7165846995
        "centre de sante la reference": { lat: 3.8878215, lon: 11.5582381 }, // OSM node/7165822166
        "centre de sante providence": { lat: 3.8985898, lon: 11.5617069 }, // OSM node/7165857943
        "centre de santé ange raphaël": { lat: 3.7950042, lon: 11.4572707 }, // OSM node/11386372004
        "centre de santé apsad": { lat: 3.8995869, lon: 11.5664474 }, // OSM node/7165861248
        "centre de santé bethesda": { lat: 3.8950692, lon: 11.5420214 }, // OSM way/192695416
        "centre de santé catholique": { lat: 3.8297701, lon: 11.5463330 }, // OSM way/193530818
        "centre de santé catholique de": { lat: 3.8889173, lon: 11.5170448 }, // OSM node/6337770013
        "centre de santé catholique nicolas barre": { lat: 3.8446034, lon: 11.5292968 }, // OSM way/191248665
        "centre de santé communautaire": { lat: 3.8323164, lon: 11.5412648 }, // OSM way/193530963
        "centre de santé communautaire de ngousso": { lat: 3.8969761, lon: 11.5392682 }, // OSM node/7165855640
        "centre de santé de base": { lat: 3.8642867, lon: 11.4890864 }, // OSM way/192842191
        "centre de santé de madagascar": { lat: 3.8807548, lon: 11.4937287 }, // OSM node/3678512661
        "centre de santé de sainte pancrace": { lat: 3.9016163, lon: 11.5618993 }, // OSM node/7165865757
        "centre de santé don de guérison": { lat: 3.9303664, lon: 11.5425301 }, // OSM node/7166812917
        "centre de santé du bien étre": { lat: 3.8771364, lon: 11.5972405 }, // OSM node/13276294288
        "centre de santé développé": { lat: 3.8607328, lon: 11.4781390 }, // OSM way/192838105
        "centre de santé fortune divine": { lat: 3.9321665, lon: 11.5802413 }, // OSM node/13272319580
        "centre de santé hoch": { lat: 3.8821195, lon: 11.5570707 }, // OSM node/7163416455
        "centre de santé integré": { lat: 3.8683268, lon: 11.5684062 }, // OSM way/192828672
        "centre de santé intégré": { lat: 3.7826450, lon: 11.5255739 }, // OSM way/193588058
        "centre de santé intégré d'abom": { lat: 3.8871757, lon: 11.5759646 }, // OSM node/13276294280
        "centre de santé intégré el rapha": { lat: 3.9697634, lon: 11.5934445 }, // OSM node/13272319597
        "centre de santé intégré moïse & elisabeth": { lat: 3.8211882, lon: 11.5218151 }, // OSM node/5161969332
        "centre de santé intégré saint maurice": { lat: 3.8853622, lon: 11.5355433 }, // OSM node/7163428860
        "centre de santé intégré sainte marie": { lat: 3.8178603, lon: 11.5238763 }, // OSM node/5161979851
        "centre de santé irad": { lat: 3.8683303, lon: 11.4581475 }, // OSM node/7148852628
        "centre de santé joie de vivre": { lat: 3.9467670, lon: 11.5844563 }, // OSM node/12237672014
        "centre de santé josepha": { lat: 3.9006650, lon: 11.5554138 }, // OSM node/7165895334
        "centre de santé la grâce de dieu": { lat: 3.9526779, lon: 11.5209240 }, // OSM way/191632455
        "centre de santé la gréce": { lat: 3.8676162, lon: 11.5765484 }, // OSM node/13276294283
        "centre de santé la patience": { lat: 3.8428414, lon: 11.4772527 }, // OSM node/7230011827
        "centre de santé la perfection": { lat: 3.8893170, lon: 11.4527521 }, // OSM way/192738221
        "centre de santé la protection": { lat: 3.9007755, lon: 11.5510499 }, // OSM way/192690792
        "centre de santé la providence": { lat: 3.8429255, lon: 11.4773389 }, // OSM node/7229970680
        "centre de santé la roche": { lat: 3.9089686, lon: 11.5483756 }, // OSM node/7166751943
        "centre de santé la vie": { lat: 3.8719504, lon: 11.4684364 }, // OSM node/7148818875
        "centre de santé le bistouri": { lat: 3.8898275, lon: 11.4923911 }, // OSM way/192730885
        "centre de santé le cénacle": { lat: 3.9536859, lon: 11.5836984 }, // OSM node/13272319599
        "centre de santé le divin": { lat: 3.9070974, lon: 11.5649825 }, // OSM node/7165883561
        "centre de santé le polyvalent": { lat: 3.8310693, lon: 11.4718449 }, // OSM way/217006245
        "centre de santé le premier secours.": { lat: 3.8929655, lon: 11.5598877 }, // OSM node/7165843261
        "centre de santé les bénédictins de st jacques": { lat: 3.9535177, lon: 11.5826167 }, // OSM node/13272319584
        "centre de santé les merveilles": { lat: 3.8251558, lon: 11.4691042 }, // OSM way/609716780
        "centre de santé les merveilles de dieu": { lat: 3.8860504, lon: 11.5904171 }, // OSM node/13276294286
        "centre de santé les merveilles de fovu": { lat: 3.8802207, lon: 11.5981351 }, // OSM node/13276294279
        "centre de santé les pelercus": { lat: 3.8815832, lon: 11.4647849 }, // OSM way/192731951
        "centre de santé lumiére": { lat: 3.8364687, lon: 11.4857460 }, // OSM way/192860947
        "centre de santé main douce-nhuka": { lat: 3.8663935, lon: 11.5326646 }, // OSM node/7163250219
        "centre de santé maman diana": { lat: 3.8443318, lon: 11.4638985 }, // OSM way/192877588
        "centre de santé marie anderson": { lat: 3.8589091, lon: 11.4594604 }, // OSM node/7148838202
        "centre de santé michelle gracia": { lat: 3.9672051, lon: 11.5939763 }, // OSM node/13272319581
        "centre de santé mission catholique de nkoabang": { lat: 3.8632240, lon: 11.5915878 }, // OSM node/3623012693
        "centre de santé miséricorde divine": { lat: 3.9630133, lon: 11.5430106 }, // OSM node/13272044780
        "centre de santé oyoma-bang": { lat: 3.8760373, lon: 11.4651995 }, // OSM node/4347378590
        "centre de santé polyvalent": { lat: 3.9477938, lon: 11.5829850 }, // OSM node/13272319561
        "centre de santé qhu;centre medico social quality heathcare unit": { lat: 3.8802383, lon: 11.4509674 }, // OSM way/192729588
        "centre de santé rita": { lat: 3.8200686, lon: 11.5331114 }, // OSM way/193558948
        "centre de santé saint etienne": { lat: 3.8337443, lon: 11.4841602 }, // OSM way/217002872
        "centre de santé saint joseph": { lat: 3.8715945, lon: 11.4642984 }, // OSM node/7148852719
        "centre de santé saint martin d' etetak abobo": { lat: 3.8770657, lon: 11.4803508 }, // OSM node/7148836611
        "centre de santé saint raphaël": { lat: 3.8429778, lon: 11.4773747 }, // OSM node/7229936372
        "centre de santé saint-gédéon": { lat: 3.8775979, lon: 11.5721392 }, // OSM node/13276294294
        "centre de santé sainte marie mère de dieu": { lat: 3.8600390, lon: 11.5935562 }, // OSM node/4470403360
        "centre de santé sainte monique": { lat: 3.8987570, lon: 11.5679544 }, // OSM node/7165854544
        "centre de santé sainte nathanaelle": { lat: 3.9038698, lon: 11.5982293 }, // OSM node/13276294278
        "centre de santé santé pour tous": { lat: 3.8912876, lon: 11.5580883 }, // OSM node/7165843697
        "centre de santé shlam humanitarian center for global services": { lat: 3.8356626, lon: 11.4572550 }, // OSM way/217735026
        "centre de santé st gok-pierre": { lat: 3.8696523, lon: 11.5378077 }, // OSM node/7163299118
        "centre de santé st joseph": { lat: 3.8710118, lon: 11.5439741 }, // OSM node/7163309319
        "centre de santé tehak helen": { lat: 3.8971350, lon: 11.5237930 }, // OSM way/192694969
        "centre de soins hospitalier source de core": { lat: 3.8945791, lon: 11.5578606 }, // OSM node/7165865997
        "centre de vaccinations internationales de yaounde": { lat: 3.8702745, lon: 11.5082310 }, // OSM node/5777072967
        "centre des urgences hopital central": { lat: 3.8705799, lon: 11.5099154 }, // OSM way/533767387
        "centre hospitalier caroline": { lat: 3.8435976, lon: 11.4786268 }, // OSM node/7281741986
        "centre hospitalier chirugical maloine sarl": { lat: 3.8475554, lon: 11.4866428 }, // OSM way/192878801
        "centre hospitalier d'essos": { lat: 3.8714219, lon: 11.5324173 }, // OSM way/222060240
        "centre hospitalier de recherche et d'application en chirurgie endoscopique et reproduction humaine": { lat: 3.9055569, lon: 11.5422008 }, // OSM way/188759112
        "centre hospitalier dominicain": { lat: 3.8602812, lon: 11.4769037 }, // OSM way/192839326
        "centre hospitalier mère-enfant deo gratias": { lat: 3.8959805, lon: 11.4922646 }, // OSM way/860642766
        "centre hospitalier pédiatrique et gynécologique nina": { lat: 3.8172274, lon: 11.4748655 }, // OSM node/5864861885
        "centre hospitalier universitaire": { lat: 3.8627065, lon: 11.4961416 }, // OSM way/230560444
        "centre international de référence “chantal biya”": { lat: 3.8635465, lon: 11.4977682 }, // OSM way/192837934
        "centre medical d'arrondissement": { lat: 3.8633230, lon: 11.4868460 }, // OSM way/192844359
        "centre medical la reference nkolbisson": { lat: 3.8792695, lon: 11.4584089 }, // OSM way/192802096
        "centre medical sainte bernadette": { lat: 3.8751938, lon: 11.5318559 }, // OSM node/7163338070
        "centre medical social": { lat: 3.8793489, lon: 11.5289090 }, // OSM way/192782803
        "centre medical ste veronique": { lat: 3.8509227, lon: 11.4876985 }, // OSM way/222102550
        "centre medical élisabeth": { lat: 3.8925681, lon: 11.5172439 }, // OSM node/6337766791
        "centre medicale sainte mathilde": { lat: 3.8428715, lon: 11.4773221 }, // OSM node/7230080168
        "centre medico-social": { lat: 3.8581095, lon: 11.5042976 }, // OSM way/192841434
        "centre médical ange david": { lat: 3.9017200, lon: 11.5607393 }, // OSM node/7165887201
        "centre médical ashyvic": { lat: 3.8619197, lon: 11.5297034 }, // OSM node/7163229397
        "centre médical assisté": { lat: 3.8269820, lon: 11.4779374 }, // OSM way/193527428
        "centre médical au bois d'amour": { lat: 3.8765846, lon: 11.5489776 }, // OSM node/7165983529
        "centre médical care first": { lat: 3.9403941, lon: 11.5809004 }, // OSM node/13272319573
        "centre médical d'arrondissement": { lat: 3.8006838, lon: 11.5044678 }, // OSM way/193574953
        "centre médical d'arrondissement d'oyom-abam": { lat: 3.8890700, lon: 11.4728261 }, // OSM way/757668295
        "centre médical d'arrondissement de nkomo": { lat: 3.8436298, lon: 11.5512815 }, // OSM way/191248672
        "centre médical d'arrondissement yaoundé i olembe": { lat: 3.9463755, lon: 11.5221115 }, // OSM way/219203270
        "centre médical d'arrondissement étoa": { lat: 3.7837303, lon: 11.4781055 }, // OSM way/219157314
        "centre médical de l'hippodrome": { lat: 3.8702370, lon: 11.5205102 }, // OSM node/6314455450
        "centre médical de la brigade du quartier général": { lat: 3.8511040, lon: 11.5050654 }, // OSM way/192852783
        "centre médical de santé": { lat: 3.8859823, lon: 11.5591089 }, // OSM way/192775406
        "centre médical espoir solidarité": { lat: 3.8739896, lon: 11.5463633 }, // OSM node/7165964350
        "centre médical fm santé": { lat: 3.8781239, lon: 11.4719226 }, // OSM way/192798350
        "centre médical la cathédrale": { lat: 3.8837825, lon: 11.5346606 }, // OSM way/219203274
        "centre médical la fraternité": { lat: 3.8842478, lon: 11.4650418 }, // OSM way/192735298
        "centre médical la gréce divine": { lat: 3.8769117, lon: 11.5867110 }, // OSM node/13276294277
        "centre médical lamat centre cadio vasculaire": { lat: 3.8856983, lon: 11.5367912 }, // OSM node/7166043517
        "centre médical le jourdain": { lat: 3.8821777, lon: 11.5161039 }, // OSM way/222098966
        "centre médical miséricorde divine": { lat: 3.8627457, lon: 11.5036478 }, // OSM node/11745911053
        "centre médical privé islamique": { lat: 3.8766636, lon: 11.5067106 }, // OSM way/192813194
        "centre médical saint luc de ngousso": { lat: 3.8993284, lon: 11.5517564 }, // OSM node/7165996431
        "centre médical saint robert": { lat: 3.9426643, lon: 11.5788889 }, // OSM node/13272319567
        "centre médical sainte héléne": { lat: 3.9678687, lon: 11.5438944 }, // OSM node/13272044778
        "centre médical sainte victoire": { lat: 3.9014042, lon: 11.5621682 }, // OSM node/7165860155
        "centre médico chirurgical d'essos": { lat: 3.8776220, lon: 11.5462344 }, // OSM node/7165700314
        "centre médico chirurgical de l'espoir": { lat: 3.8731241, lon: 11.5359462 }, // OSM node/7165682017
        "centre médico sanitaire de l'espoir": { lat: 3.8815749, lon: 11.5572692 }, // OSM node/7163395313
        "centre médico social": { lat: 3.8468832, lon: 11.5254679 }, // OSM way/192876728
        "centre médico social français": { lat: 3.8570057, lon: 11.5175834 }, // OSM node/419588091
        "centre médico-chirurgical queen mary": { lat: 3.8409739, lon: 11.4954751 }, // OSM node/12441687901
        "centre médico-social vermeille": { lat: 3.8841706, lon: 11.5565668 }, // OSM way/769366899
        "centre national de réhabilitation des personnes handicapées": { lat: 3.8506339, lon: 11.4780986 }, // OSM way/219157317
        "clinique": { lat: 3.8461780, lon: 11.5218197 }, // OSM way/192881376
        "clinique de bastos": { lat: 3.8902253, lon: 11.5179103 }, // OSM way/193965746
        "clinique de l'espoir (site 1)": { lat: 3.8458495, lon: 11.4866674 }, // OSM node/5596176330
        "clinique de l'espoir (site 2)": { lat: 3.8785092, lon: 11.5475540 }, // OSM node/7165700317
        "clinique du 6ème bonheur": { lat: 3.8732088, lon: 11.5416349 }, // OSM node/7165640044
        "clinique dutrelle": { lat: 3.8879058, lon: 11.5398341 }, // OSM node/7165838224
        "clinique et maternité": { lat: 3.8693217, lon: 11.5317101 }, // OSM way/192821580
        "clinique hope house": { lat: 3.8691980, lon: 11.5317453 }, // OSM node/7163267836
        "clinique la fortune divine": { lat: 3.9425349, lon: 11.5802144 }, // OSM node/13272319589
        "clinique la passerelle": { lat: 3.8746859, lon: 11.4683502 }, // OSM way/435395800
        "clinique la santé les 3 phoenix": { lat: 3.9445977, lon: 11.5831285 }, // OSM node/13272319585
        "clinique médicale enfants malades": { lat: 3.8722548, lon: 11.5307381 }, // OSM node/7165664871
        "clinique médico-chirurgicale sainte-marie": { lat: 3.8973905, lon: 11.5481361 }, // OSM way/219203273
        "clinique sainte cecile": { lat: 3.8643295, lon: 11.5412092 }, // OSM way/192842567
        "clinique sainte thérèse d'etoudi": { lat: 3.9166055, lon: 11.5272520 }, // OSM way/191994336
        "clinique sainte-maithe": { lat: 3.8801278, lon: 11.5264083 }, // OSM node/6315935395
        "clinique st christine": { lat: 3.8341012, lon: 11.4787218 }, // OSM way/222106302
        "clinique vétérinaire": { lat: 3.9006048, lon: 11.5090048 }, // OSM node/6337677572
        "clinique vétérinaire de ngousso": { lat: 3.8998703, lon: 11.5548139 }, // OSM node/7165996429
        "clinique ze meka": { lat: 3.8770891, lon: 11.5200834 }, // OSM way/192812391
        "clinique: st joseph cancer center": { lat: 3.8795672, lon: 11.5369151 }, // OSM node/7166000698
        "cma de mvog-ada": { lat: 3.8637640, lon: 11.5273853 }, // OSM node/10753137105
        "croix rouge camerounaise ( clinique)": { lat: 3.8692600, lon: 11.5124871 }, // OSM way/192820765
        "croix rouge camerounaise (site 1)": { lat: 3.8689298, lon: 11.5127036 }, // OSM node/6308090915
        "croix rouge camerounaise (site 2)": { lat: 3.8753132, lon: 11.5175034 }, // OSM way/192810183
        "de la chance": { lat: 3.8909340, lon: 11.4699186 }, // OSM way/192734708
        "diagnosticis cameroon": { lat: 3.8796532, lon: 11.5348115 }, // OSM way/221017747
        "dispensaire (site 1)": { lat: 3.8941165, lon: 11.5299816 }, // OSM way/192692754
        "dispensaire (site 2)": { lat: 3.8419419, lon: 11.5093749 }, // OSM way/193504167
        "dispensaire (site 3)": { lat: 3.8349204, lon: 11.5370517 }, // OSM way/193530510
        "dispensaire (site 4)": { lat: 3.8414209, lon: 11.4996620 }, // OSM way/222859466
        "dispensaire d'étoudi": { lat: 3.9190327, lon: 11.5278160 }, // OSM way/191994504
        "dispensaire de l'onu": { lat: 3.8919171, lon: 11.5061738 }, // OSM node/6337757203
        "dispensaire de mimboman": { lat: 3.8697890, lon: 11.5602646 }, // OSM way/219203275
        "dispensaire maternité": { lat: 3.8591415, lon: 11.5649760 }, // OSM way/204121310
        "dispensaire mvog-ada": { lat: 3.8636498, lon: 11.5271929 }, // OSM node/6310687640
        "etoug-ebe baptist hospital (site 1)": { lat: 3.8475145, lon: 11.4853218 }, // OSM way/221005926
        "etoug-ebe baptist hospital (site 2)": { lat: 3.8499600, lon: 11.4831572 }, // OSM way/756253076
        "fondation les divines": { lat: 3.8763795, lon: 11.4696643 }, // OSM way/192798125
        "fondation medical andre fouda": { lat: 3.8750904, lon: 11.5306021 }, // OSM way/763921194
        "fondation médecine d'afrique": { lat: 3.8368686, lon: 11.4859222 }, // OSM way/192856501
        "fondation médicale ad lucem": { lat: 3.8428854, lon: 11.5613896 }, // OSM way/205659731
        "fondation médicale ad lucem au cameroun": { lat: 3.8926644, lon: 11.5090860 }, // OSM node/6337690369
        "fondation médicale bengolo et fils": { lat: 3.8717939, lon: 11.5340076 }, // OSM way/192821047
        "fondation médicale de la paix (site 1)": { lat: 3.8911056, lon: 11.5648873 }, // OSM node/7165800678
        "fondation médicale de la paix (site 2)": { lat: 3.8921546, lon: 11.5672340 }, // OSM way/219203276
        "fondation médicale mine et da sylva": { lat: 3.8401909, lon: 11.5951909 }, // OSM node/7179451285
        "fondation médicale saint clair": { lat: 3.8803320, lon: 11.5895673 }, // OSM node/13276294272
        "fondation médico-chirurgicale maria rosa nsisim": { lat: 3.8121305, lon: 11.5022910 }, // OSM node/4883735221
        "g.t labo": { lat: 3.8847958, lon: 11.5028341 }, // OSM way/192780695
        "garnison militaire": { lat: 3.8542865, lon: 11.5170317 }, // OSM way/192853910
        "gic santé": { lat: 3.8318128, lon: 11.5356075 }, // OSM way/219157320
        "groupe médical saint hilaire": { lat: 3.8945582, lon: 11.5087442 }, // OSM way/192686803
        "groupement d'initiative commune santé (site 1)": { lat: 3.8629545, lon: 11.5453566 }, // OSM way/192841273
        "groupement d'initiative commune santé (site 2)": { lat: 3.8243756, lon: 11.5526624 }, // OSM way/193535179
        "groupement d'investissement communautaire santé le sonline": { lat: 3.9521428, lon: 11.5298241 }, // OSM way/219203277
        "gt labo": { lat: 3.8636288, lon: 11.4992709 }, // OSM node/5695789322
        "hcnps": { lat: 3.8161721, lon: 11.5317451 }, // OSM node/11933010810
        "hopital central de yaoundé": { lat: 3.8712896, lon: 11.5102495 }, // OSM way/215363594
        "hopital des soeurs": { lat: 3.8345997, lon: 11.4785094 }, // OSM way/217003820
        "hopital du bien": { lat: 3.8694286, lon: 11.5004381 }, // OSM way/192820615
        "hopital sainte thérèse": { lat: 3.8696111, lon: 11.5023621 }, // OSM way/192824575
        "hygiène mobile": { lat: 3.8699215, lon: 11.5082292 }, // OSM node/8108601617
        "hôpital bethesda": { lat: 3.8841895, lon: 11.5081565 }, // OSM way/192778053
        "hôpital catholique deo gratias afrique future": { lat: 3.9238880, lon: 11.5049263 }, // OSM way/219203280
        "hôpital de district d'efoulan": { lat: 3.8342458, lon: 11.5062747 }, // OSM way/1365316743
        "hôpital de district de biyem-assi": { lat: 3.8340856, lon: 11.4850163 }, // OSM way/191166264
        "hôpital de district de mvog ada": { lat: 3.8637221, lon: 11.5272251 }, // OSM node/7163242975
        "hôpital de la caisse": { lat: 3.8712380, lon: 11.5325605 }, // OSM way/192821362
        "hôpital de la cass": { lat: 3.8582118, lon: 11.5360960 }, // OSM way/410236396
        "hôpital de la cité verte": { lat: 3.8760929, lon: 11.4899307 }, // OSM way/236844355
        "hôpital gynéco obstétrique et pédiatrique de yaoundé": { lat: 3.9077898, lon: 11.5393974 }, // OSM relation/2595993
        "hôpital général de yaoundé": { lat: 3.9069342, lon: 11.5411525 }, // OSM way/533783280
        "hôpital jamot": { lat: 3.9005713, lon: 11.5194339 }, // OSM relation/11993012
        "hôpital militaire": { lat: 3.8540871, lon: 11.5173674 }, // OSM way/192853125
        "hôpital protestant de djoungolo": { lat: 3.8841838, lon: 11.5208742 }, // OSM way/191158128
        "la fraternité d'etetak": { lat: 3.8804019, lon: 11.4790035 }, // OSM way/192776551
        "la passerelle clinique": { lat: 3.8748021, lon: 11.4684997 }, // OSM way/221026549
        "laboratoire": { lat: 3.8451055, lon: 11.5458865 }, // OSM way/192869819
        "laboratoire bourgeois": { lat: 3.9072911, lon: 11.5627090 }, // OSM node/7166621371
        "laboratoire d'analyse medicales de l'ecxellence": { lat: 3.8495541, lon: 11.4865654 }, // OSM node/13301683020
        "laboratoire d'analyse médicale": { lat: 3.8973429, lon: 11.5734205 }, // OSM node/13276294276
        "laboratoire d'analyse médicale du centre": { lat: 3.8548733, lon: 11.5202386 }, // OSM way/410232320
        "laboratoire de santé hygiène mobile": { lat: 3.8701220, lon: 11.5085904 }, // OSM node/5777072966
        "laboratoire lumen christ": { lat: 3.8640225, lon: 11.4975511 }, // OSM node/5776914152
        "le jourdain hôpital": { lat: 3.8360983, lon: 11.4952413 }, // OSM way/193506251
        "le samaritain plus": { lat: 3.8442102, lon: 11.4531028 }, // OSM node/7153637348
        "maeva care clinique": { lat: 3.8699567, lon: 11.5300085 }, // OSM node/7163243947
        "maternité marie étoudi": { lat: 3.9187753, lon: 11.5275417 }, // OSM way/191996250
        "moyo polyclinique yde cameroun": { lat: 3.8722418, lon: 11.4726294 }, // OSM way/761466341
        "polyclinique du palais": { lat: 3.8941892, lon: 11.5036588 }, // OSM node/5824969054
        "polyclinique innov'a": { lat: 3.8007453, lon: 11.5260066 }, // OSM way/410014241
        "polyclinique mbarga": { lat: 3.8473312, lon: 11.5181955 }, // OSM way/192865173
        "polyclinique médicale chinoise": { lat: 3.8429999, lon: 11.5417424 }, // OSM way/193510070
        "q7 hôpital": { lat: 3.8360396, lon: 11.4835363 }, // OSM node/8460263826
        "reference clinic mimboman": { lat: 3.8761056, lon: 11.5691491 }, // OSM node/10013418817
        "saint-luc": { lat: 3.8990453, lon: 11.5511765 }, // OSM node/4956850721
        "sidje loic": { lat: 3.8716180, lon: 11.5056203 }, // OSM way/602635130
        "zion reference medical clinic": { lat: 3.8767421, lon: 11.5687495 }, // OSM node/10013409318
        // --- MARCHÉS PUBLICS (39 lieux) ---
        "central market": { lat: 3.8667026, lon: 11.5170169 }, // OSM node/14004711916
        "foire de tsinga": { lat: 3.8957459, lon: 11.4986053 }, // OSM way/218539491
        "grand marché de biyem-assi (site 1)": { lat: 3.8356627, lon: 11.4864677 }, // OSM way/218539492
        "grand marché de biyem-assi (site 2)": { lat: 3.8421093, lon: 11.4886513 }, // OSM way/218539493
        "marche mvog betsi": { lat: 3.8664157, lon: 11.4866697 }, // OSM node/11422740207
        "marche national": { lat: 3.8704603, lon: 11.5012465 }, // OSM way/192828059
        "marche ongola": { lat: 3.8681654, lon: 11.5180630 }, // OSM node/12870193330
        "marché (site 1)": { lat: 3.8718788, lon: 11.5404650 }, // OSM way/192830581
        "marché (site 2)": { lat: 3.8627165, lon: 11.4782521 }, // OSM way/192839039
        "marché acacia": { lat: 3.8420008, lon: 11.4895355 }, // OSM node/14026669554
        "marché artisanal": { lat: 3.8712341, lon: 11.5180466 }, // OSM way/188700997
        "marché aux bestiaux": { lat: 3.8874130, lon: 11.4942583 }, // OSM way/218539503
        "marché aux fleurs": { lat: 3.8685002, lon: 11.5169376 }, // OSM way/192826006
        "marché aux fruits et légumes": { lat: 3.8696862, lon: 11.5190526 }, // OSM way/236959045
        "marché central": { lat: 3.8663214, lon: 11.5178588 }, // OSM way/218539499
        "marché d'ekounou": { lat: 3.8450468, lon: 11.5415570 }, // OSM way/192866062
        "marché d'essos": { lat: 3.8698804, lon: 11.5424040 }, // OSM way/198684142
        "marché de bois": { lat: 3.8244306, lon: 11.5442618 }, // OSM way/218539504
        "marché de melen": { lat: 3.8684693, lon: 11.4963566 }, // OSM node/13992367639
        "marché de mvog mbi": { lat: 3.8505723, lon: 11.5208378 }, // OSM node/1987811293
        "marché de nkol eton": { lat: 3.8883901, lon: 11.5200739 }, // OSM node/2381896693
        "marché de nkolbisson (site 1)": { lat: 3.8716005, lon: 11.4545305 }, // OSM node/7162366129
        "marché de nkolbisson (site 2)": { lat: 3.8829189, lon: 11.4679996 }, // OSM node/7162367413
        "marché de sable et gravier": { lat: 3.8353148, lon: 11.5413308 }, // OSM way/218539506
        "marché des vivres & fruits du parcours vita": { lat: 3.9151786, lon: 11.5010042 }, // OSM way/977035760
        "marché du 8ème": { lat: 3.8890327, lon: 11.4970379 }, // OSM way/218539507
        "marché madagascar": { lat: 3.8803805, lon: 11.4927717 }, // OSM way/35968865
        "marché mfoundi a": { lat: 3.8643084, lon: 11.5231115 }, // OSM way/223994350
        "marché mokolo": { lat: 3.8747457, lon: 11.5009623 }, // OSM way/218539502
        "marché nsam": { lat: 3.8293039, lon: 11.5100817 }, // OSM way/218539498
        "marché obili": { lat: 3.8501504, lon: 11.4933714 }, // OSM node/11959695417
        "marché total ngousso": { lat: 3.8973811, lon: 11.5501010 }, // OSM node/7184491425
        "marché étoudi": { lat: 3.9148929, lon: 11.5252642 }, // OSM way/218539508
        "mokolo en bas": { lat: 3.8728378, lon: 11.5000478 }, // OSM way/1473818300
        "petit marché (site 1)": { lat: 3.8929171, lon: 11.5488087 }, // OSM node/7184491424
        "petit marché (site 2)": { lat: 3.8912327, lon: 11.5670980 }, // OSM node/7184508685
        "petit marché de fruit": { lat: 3.9220004, lon: 11.5387277 }, // OSM node/7184499271
        "petit marché mvog ada": { lat: 3.8671492, lon: 11.5260639 }, // OSM node/7184455473
        "vente des fruits": { lat: 3.8797643, lon: 11.5503433 }, // OSM node/7184497295
        // --- SUPERMARCHÉS ET GRANDS COMMERCES (68 lieux) ---
        "\\\"dovv, tongolo\\\"": { lat: 3.9081397, lon: 11.5287721 }, // OSM way/525564645
        "alimentation oncle rené": { lat: 3.8372587, lon: 11.4849752 }, // OSM node/4262441331
        "bon prix": { lat: 3.8924961, lon: 11.5131003 }, // OSM node/420427576
        "carrefour market": { lat: 3.8343417, lon: 11.5408361 }, // OSM node/13278572176
        "carrefour momebeingal": { lat: 3.8912572, lon: 11.5669043 }, // OSM node/10091211200
        "carrefour warda [supermarchés et grands commerces]": { lat: 3.8766370, lon: 11.5130299 }, // OSM node/10679480665
        "casino (site 1)": { lat: 3.8625305, lon: 11.5204464 }, // OSM way/219052049
        "casino (site 2)": { lat: 3.8880310, lon: 11.5159782 }, // OSM way/767476718
        "casino poste": { lat: 3.8632968, lon: 11.5202736 }, // OSM node/14004711250
        "centragel": { lat: 3.8933693, lon: 11.5128610 }, // OSM way/193966613
        "des lys": { lat: 3.7834509, lon: 11.5246532 }, // OSM node/5896761688
        "dovv (site 1)": { lat: 3.8733523, lon: 11.5017313 }, // OSM node/4010722854
        "dovv (site 2)": { lat: 3.8698775, lon: 11.4799981 }, // OSM way/192820328
        "dovv (site 3)": { lat: 3.8402552, lon: 11.4949528 }, // OSM way/193505237
        "dovv (site 4)": { lat: 3.8737501, lon: 11.5402781 }, // OSM way/410311070
        "dovv awae": { lat: 3.8291988, lon: 11.5533367 }, // OSM node/13995852734
        "dovv bastos": { lat: 3.8925406, lon: 11.5101027 }, // OSM way/193960633
        "dovv mendong": { lat: 3.8310556, lon: 11.4735722 }, // OSM node/10171194218
        "dovv ngousso": { lat: 3.9081554, lon: 11.5413440 }, // OSM node/7165885470
        "dovv shakespeare": { lat: 3.8612176, lon: 11.5726384 }, // OSM node/11459698870
        "dovv supermarket": { lat: 3.7992939, lon: 11.5226361 }, // OSM node/7938774585
        "dovv ékié": { lat: 3.8311116, lon: 11.5397683 }, // OSM node/13994572154
        "dôvv simbock": { lat: 3.8227904, lon: 11.4720959 }, // OSM node/9070377541
        "ecomarché": { lat: 3.8839800, lon: 11.5168074 }, // OSM node/6311082103
        "fekoue supermarche": { lat: 3.8698554, lon: 11.5030700 }, // OSM node/2033639599
        "fokou": { lat: 3.8705127, lon: 11.5340137 }, // OSM node/7232381127
        "idole sarl": { lat: 3.8726763, lon: 11.4534663 }, // OSM node/7168974704
        "kenza market": { lat: 3.8758702, lon: 11.5438497 }, // OSM node/7232369043
        "kenza market 100% bio": { lat: 3.8447971, lon: 11.4866826 }, // OSM node/5582117322
        "kumayas": { lat: 3.8683795, lon: 11.5167150 }, // OSM node/14004692066
        "la grâce": { lat: 3.9655442, lon: 11.5936807 }, // OSM node/2997572590
        "la paroisse de la mode": { lat: 3.8735607, lon: 11.5017188 }, // OSM node/13731998666
        "le best": { lat: 3.8675021, lon: 11.5308923 }, // OSM node/7232371636
        "mahima (site 1)": { lat: 3.8462745, lon: 11.5191388 }, // OSM node/5521168470
        "mahima (site 2)": { lat: 3.8658445, lon: 11.5195926 }, // OSM node/12455861302
        "mahima (site 3)": { lat: 3.8739955, lon: 11.5410122 }, // OSM way/410311071
        "mahima supermarché": { lat: 3.8777484, lon: 11.5249459 }, // OSM node/6315935388
        "max": { lat: 3.8817535, lon: 11.5056628 }, // OSM node/6316081618
        "mfoundi mall": { lat: 3.8660182, lon: 11.5233194 }, // OSM node/14004580056
        "micc jouvence": { lat: 3.8290549, lon: 11.4799567 }, // OSM node/5045015341
        "montana": { lat: 3.8688860, lon: 11.5190329 }, // OSM node/4591850216
        "niki": { lat: 3.8650735, lon: 11.5192562 }, // OSM node/6308327460
        "niki central": { lat: 3.8650737, lon: 11.5192511 }, // OSM node/14004589069
        "niki mokolo": { lat: 3.8743830, lon: 11.4994200 }, // OSM node/5777057821
        "niki nlongkak": { lat: 3.8857863, lon: 11.5206456 }, // OSM node/6315935440
        "nziko": { lat: 3.8656919, lon: 11.5197577 }, // OSM node/2276192086
        "option snak": { lat: 3.8362471, lon: 11.4846299 }, // OSM node/4262441357
        "orca": { lat: 3.8873655, lon: 11.5385966 }, // OSM way/193964640
        "oumbe": { lat: 3.8956368, lon: 11.5233359 }, // OSM node/5275099691
        "rayco nkol-eton": { lat: 3.8887278, lon: 11.5188607 }, // OSM way/410523808
        "santa lucia (site 1)": { lat: 3.8252064, lon: 11.5170607 }, // OSM node/8989860018
        "santa lucia (site 2)": { lat: 3.7927409, lon: 11.5228581 }, // OSM node/11384443268
        "santa lucia ahala": { lat: 3.7953686, lon: 11.4920885 }, // OSM way/1365305237
        "santa lucia lycée bilingue": { lat: 3.8797440, lon: 11.5505494 }, // OSM node/5899225085
        "santa lucia melen": { lat: 3.8640860, lon: 11.4953578 }, // OSM node/5777138840
        "santa lucia ngousso": { lat: 3.8927112, lon: 11.5484292 }, // OSM way/527204580
        "santa maria": { lat: 3.8279879, lon: 11.5498327 }, // OSM node/8130121839
        "santa marya": { lat: 3.8478430, lon: 11.4861463 }, // OSM way/425549014
        "sentimental": { lat: 3.8742516, lon: 11.5008310 }, // OSM way/410271022
        "socropole tsinga": { lat: 3.8879071, lon: 11.5005597 }, // OSM node/3893849751
        "soneco": { lat: 3.8867467, lon: 11.5371932 }, // OSM node/2805025334
        "spar": { lat: 3.8820689, lon: 11.5134077 }, // OSM node/13301244631
        "super u ntougou": { lat: 3.8950154, lon: 11.5002167 }, // OSM way/1177251338
        "supermarche socropole": { lat: 3.8729733, lon: 11.4548201 }, // OSM way/756881783
        "supermarché ecomax": { lat: 3.8080001, lon: 11.5172322 }, // OSM node/7993239686
        "supermarché mahima": { lat: 3.8777909, lon: 11.5251683 }, // OSM way/192816302
        "supermarché niki": { lat: 3.8376745, lon: 11.4859961 }, // OSM node/4262441368
        "épicerie chinoise bastos": { lat: 3.8866657, lon: 11.5119652 }, // OSM way/193965265
        // --- STATIONS-SERVICE (174 lieux) ---
        "\\\"ola energy, rail ngousso\\\"": { lat: 3.9085121, lon: 11.5366804 }, // OSM way/525560428
        "alpha axe": { lat: 3.8237532, lon: 11.4900512 }, // OSM node/13712283770
        "alpha oil": { lat: 3.8954358, lon: 11.4564771 }, // OSM node/7169281560
        "axx sopropec": { lat: 3.7812365, lon: 11.5259643 }, // OSM node/5896761285
        "blessing": { lat: 3.7882490, lon: 11.4703788 }, // OSM node/11384445117
        "bocom (site 1)": { lat: 3.8209514, lon: 11.5221262 }, // OSM node/5161969333
        "bocom (site 2)": { lat: 3.7932190, lon: 11.4740315 }, // OSM node/11394091101
        "bocom (site 3)": { lat: 3.8566196, lon: 11.5283836 }, // OSM way/410234398
        "bocom ahala": { lat: 3.8010727, lon: 11.5055149 }, // OSM node/12643359255
        "bocom mfou-assi": { lat: 3.8083691, lon: 11.4643257 }, // OSM way/980544167
        "bota oil (site 1)": { lat: 3.7847432, lon: 11.4626740 }, // OSM node/4381912189
        "bota oil (site 2)": { lat: 3.8025405, lon: 11.5095999 }, // OSM node/11384370511
        "camaco": { lat: 3.8311732, lon: 11.4823858 }, // OSM way/410052800
        "camoco": { lat: 3.8563282, lon: 11.5276785 }, // OSM way/410234399
        "care oil": { lat: 3.8674050, lon: 11.5512004 }, // OSM way/221845007
        "confex oil (site 1)": { lat: 3.8301804, lon: 11.4932627 }, // OSM node/7281743785
        "confex oil (site 2)": { lat: 3.8865894, lon: 11.4917705 }, // OSM way/410453806
        "confex oil (site 3)": { lat: 3.8965848, lon: 11.5303473 }, // OSM way/410534594
        "delta petroleum (site 1)": { lat: 3.9098702, lon: 11.5247279 }, // OSM way/192007408
        "delta petroleum (site 2)": { lat: 3.8642625, lon: 11.5434426 }, // OSM way/410300681
        "delta petroleum cameroun": { lat: 3.8664499, lon: 11.5401036 }, // OSM way/410301791
        "green oil (site 1)": { lat: 3.8203963, lon: 11.5148993 }, // OSM node/4381907389
        "green oil (site 2)": { lat: 3.8577444, lon: 11.5820319 }, // OSM node/4470305285
        "green oil (site 3)": { lat: 3.8372233, lon: 11.4741598 }, // OSM way/410057218
        "green oil graissage": { lat: 3.8488474, lon: 11.4825093 }, // OSM node/6772095955
        "gulfin mvogbetsi": { lat: 3.8681410, lon: 11.4854514 }, // OSM way/410262478
        "gulfin nsam": { lat: 3.8323160, lon: 11.5111663 }, // OSM node/9079151417
        "gulfin obobogo": { lat: 3.8232543, lon: 11.5018035 }, // OSM way/410035659
        "gulfin-santa barbara": { lat: 3.9150361, lon: 11.5321218 }, // OSM node/9779831590
        "iresco": { lat: 3.8312628, lon: 11.4659949 }, // OSM way/410057016
        "jociddalo": { lat: 3.8445840, lon: 11.5411546 }, // OSM node/13838758342
        "mobyl petrolium": { lat: 3.8061058, lon: 11.5091465 }, // OSM node/454902345
        "mrs (bata)": { lat: 3.8890123, lon: 11.5221152 }, // OSM way/410523813
        "mrs (rond point)": { lat: 3.8843759, lon: 11.5200571 }, // OSM way/410518488
        "mrs (site 1)": { lat: 3.8865273, lon: 11.5307399 }, // OSM node/909317722
        "mrs (site 10)": { lat: 3.8785017, lon: 11.5491275 }, // OSM way/410318748
        "mrs (site 11)": { lat: 3.8768958, lon: 11.4960041 }, // OSM way/410453040
        "mrs (site 12)": { lat: 3.8780338, lon: 11.5105575 }, // OSM way/410506578
        "mrs (site 2)": { lat: 3.8697359, lon: 11.5336302 }, // OSM node/7232273107
        "mrs (site 3)": { lat: 3.8473589, lon: 11.5211143 }, // OSM way/192869854
        "mrs (site 4)": { lat: 3.8858914, lon: 11.5362591 }, // OSM way/221397877
        "mrs (site 5)": { lat: 3.8556442, lon: 11.4903766 }, // OSM way/410067687
        "mrs (site 6)": { lat: 3.8594542, lon: 11.5352635 }, // OSM way/410237334
        "mrs (site 7)": { lat: 3.8631249, lon: 11.5260176 }, // OSM way/410239022
        "mrs (site 8)": { lat: 3.8622157, lon: 11.5242342 }, // OSM way/410239532
        "mrs (site 9)": { lat: 3.8446618, lon: 11.5411892 }, // OSM way/410294614
        "mrs emana 1": { lat: 3.9169628, lon: 11.5203444 }, // OSM way/410578743
        "mrs melen": { lat: 3.8639569, lon: 11.4980735 }, // OSM node/5776915755
        "mrs messa 2": { lat: 3.8728213, lon: 11.5025351 }, // OSM way/410271017
        "mrs mokolo": { lat: 3.8723525, lon: 11.4967994 }, // OSM node/5777057774
        "mrs mokolo 1": { lat: 3.8731402, lon: 11.4997764 }, // OSM way/410271018
        "mrs mvan": { lat: 3.8269176, lon: 11.5173879 }, // OSM way/410037427
        "mrs nsam": { lat: 3.8284127, lon: 11.5083382 }, // OSM way/410022865
        "mrs nsimeyong": { lat: 3.8399965, lon: 11.4963594 }, // OSM way/410213890
        "mrs olezoa": { lat: 3.8500325, lon: 11.5149729 }, // OSM way/354257851
        "mrs sopecam": { lat: 3.8442926, lon: 11.5165014 }, // OSM way/410050300
        "mrst abbia- nouma": { lat: 3.8680150, lon: 11.5176903 }, // OSM way/410248048
        "neptune (site 1)": { lat: 3.8505688, lon: 11.5006237 }, // OSM node/2543948982
        "neptune (site 2)": { lat: 3.9017933, lon: 11.5342062 }, // OSM node/7831987185
        "neptune (site 3)": { lat: 3.8245619, lon: 11.5434703 }, // OSM node/7993239788
        "neptune etoudi": { lat: 3.9178748, lon: 11.5278883 }, // OSM node/9041239828
        "neptune mbalngong": { lat: 3.8021264, lon: 11.4638552 }, // OSM node/10231599007
        "neptune oil (site 1)": { lat: 3.8690435, lon: 11.5601862 }, // OSM node/3623018689
        "neptune oil (site 10)": { lat: 3.8512417, lon: 11.5324178 }, // OSM way/221800884
        "neptune oil (site 11)": { lat: 3.8393614, lon: 11.5075612 }, // OSM way/410223418
        "neptune oil (site 12)": { lat: 3.9456647, lon: 11.5223869 }, // OSM way/410582254
        "neptune oil (site 13)": { lat: 3.9452822, lon: 11.5154356 }, // OSM way/977976661
        "neptune oil (site 14)": { lat: 3.8196098, lon: 11.4714166 }, // OSM way/980545753
        "neptune oil (site 2)": { lat: 3.8583750, lon: 11.5760088 }, // OSM node/3623412472
        "neptune oil (site 3)": { lat: 3.8121325, lon: 11.5300330 }, // OSM node/5223383322
        "neptune oil (site 4)": { lat: 3.8798368, lon: 11.5551522 }, // OSM node/7232291265
        "neptune oil (site 5)": { lat: 3.8854299, lon: 11.5517817 }, // OSM node/7241776162
        "neptune oil (site 6)": { lat: 3.8428954, lon: 11.5313545 }, // OSM node/7831933493
        "neptune oil (site 7)": { lat: 3.9625711, lon: 11.5390011 }, // OSM node/7831987385
        "neptune oil (site 8)": { lat: 3.7949755, lon: 11.4846427 }, // OSM node/11384443713
        "neptune oil (site 9)": { lat: 3.8577218, lon: 11.5219227 }, // OSM way/221413691
        "neptune oil bastos": { lat: 3.8923801, lon: 11.5121202 }, // OSM node/6337753925
        "neptune oil tropicana": { lat: 3.8165118, lon: 11.5260725 }, // OSM way/410036313
        "nickel oil (site 1)": { lat: 3.8984536, lon: 11.5689374 }, // OSM node/7241842804
        "nickel oil (site 2)": { lat: 3.7853498, lon: 11.4540398 }, // OSM node/12441688703
        "nkol-so'o": { lat: 3.8698262, lon: 11.4804258 }, // OSM node/11455047214
        "oaxy": { lat: 3.9077958, lon: 11.5663431 }, // OSM node/7241837105
        "oil lybia": { lat: 3.8501318, lon: 11.4863364 }, // OSM way/221315610
        "oilibya (site 1)": { lat: 3.8718587, lon: 11.5244039 }, // OSM node/909265827
        "oilibya (site 2)": { lat: 3.8883393, lon: 11.5446675 }, // OSM node/7241815473
        "oilibya (site 3)": { lat: 3.8526471, lon: 11.5373849 }, // OSM way/221413682
        "oilibya (site 4)": { lat: 3.8776879, lon: 11.4950645 }, // OSM way/222057756
        "oilibya (site 5)": { lat: 3.8642335, lon: 11.5283431 }, // OSM way/410238210
        "oilibya (site 6)": { lat: 3.8743973, lon: 11.5408642 }, // OSM way/410311406
        "oilibya (site 7)": { lat: 3.8782161, lon: 11.5095288 }, // OSM way/410504178
        "oilibya emana": { lat: 3.9178047, lon: 11.5201930 }, // OSM way/410578744
        "oilibya new messa": { lat: 3.8727270, lon: 11.5029844 }, // OSM way/410271020
        "oilibya rond-point express": { lat: 3.8356756, lon: 11.4842429 }, // OSM way/410061880
        "oillybia olezoa": { lat: 3.8472788, lon: 11.5146692 }, // OSM way/410051367
        "ola": { lat: 3.7965908, lon: 11.4994371 }, // OSM node/11394103230
        "ola energy": { lat: 3.8832828, lon: 11.5187355 }, // OSM way/222055085
        "petrolex (site 1)": { lat: 3.8478847, lon: 11.4829050 }, // OSM node/4322947861
        "petrolex (site 2)": { lat: 3.8918607, lon: 11.5476683 }, // OSM way/410542026
        "petrolex (site 3)": { lat: 3.9561474, lon: 11.5333552 }, // OSM way/410582605
        "petrolex mvan": { lat: 3.8139256, lon: 11.5116146 }, // OSM way/410017102
        "petrolex nsam": { lat: 3.8163875, lon: 11.5095540 }, // OSM way/410018406
        "socaepe (site 1)": { lat: 3.8620974, lon: 11.5855950 }, // OSM node/1012761717
        "socaepe (site 2)": { lat: 3.7940623, lon: 11.5221469 }, // OSM way/221413683
        "station neptune": { lat: 3.9634542, lon: 11.5935492 }, // OSM way/292698055
        "station tradex": { lat: 3.9010896, lon: 11.5583764 }, // OSM way/410537519
        "texaco": { lat: 3.8756134, lon: 11.5452815 }, // OSM way/192815535
        "texaco messa": { lat: 3.8724342, lon: 11.5025695 }, // OSM node/2303494207
        "total (site 1)": { lat: 3.8662781, lon: 11.5026352 }, // OSM node/7131558856
        "total (site 10)": { lat: 3.8634829, lon: 11.5461285 }, // OSM way/410296420
        "total (site 11)": { lat: 3.8756786, lon: 11.5454761 }, // OSM way/410313244
        "total (site 12)": { lat: 3.8760624, lon: 11.5077199 }, // OSM way/977011189
        "total (site 2)": { lat: 3.8194117, lon: 11.5604351 }, // OSM node/11549320435
        "total (site 3)": { lat: 3.8510920, lon: 11.5214636 }, // OSM way/192853072
        "total (site 4)": { lat: 3.8733856, lon: 11.5295662 }, // OSM way/221016426
        "total (site 5)": { lat: 3.8979546, lon: 11.5499172 }, // OSM way/222053036
        "total (site 6)": { lat: 3.8674155, lon: 11.5269818 }, // OSM way/222059037
        "total (site 7)": { lat: 3.8250680, lon: 11.5369121 }, // OSM way/410036784
        "total (site 8)": { lat: 3.8485204, lon: 11.5184284 }, // OSM way/410052451
        "total (site 9)": { lat: 3.8677103, lon: 11.5497264 }, // OSM way/410295523
        "total 1 nkomkana": { lat: 3.8837719, lon: 11.4942596 }, // OSM way/410458704
        "total biteng": { lat: 3.8501306, lon: 11.5620168 }, // OSM way/387112858
        "total boulevard presidentiel": { lat: 3.8847537, lon: 11.5206492 }, // OSM way/222058139
        "total briqueterie": { lat: 3.8759846, lon: 11.5077274 }, // OSM node/9041195035
        "total carrefour emia": { lat: 3.8626712, lon: 11.5039705 }, // OSM node/2017412464
        "total carrefour yannick": { lat: 3.9083927, lon: 11.5284304 }, // OSM way/525564642
        "total ebom": { lat: 3.8101154, lon: 11.4904264 }, // OSM node/4367561021
        "total elig-essono": { lat: 3.8703970, lon: 11.5239792 }, // OSM node/3604543340
        "total essos": { lat: 3.8758006, lon: 11.5454212 }, // OSM node/9041273055
        "total etoudi": { lat: 3.9142476, lon: 11.5255963 }, // OSM node/9041250683
        "total fouda": { lat: 3.8734591, lon: 11.5295170 }, // OSM node/9041206007
        "total gulfin": { lat: 3.8404671, lon: 11.4770008 }, // OSM node/4215091493
        "total maczi": { lat: 3.8064142, lon: 11.5136951 }, // OSM way/221718611
        "total melen": { lat: 3.8641610, lon: 11.4967746 }, // OSM node/5776960933
        "total mendong": { lat: 3.8303238, lon: 11.4771682 }, // OSM way/410060047
        "total messa": { lat: 3.8729925, lon: 11.5008487 }, // OSM way/410271023
        "total mfoundassi 1": { lat: 3.8491472, lon: 11.5211198 }, // OSM way/188156364
        "total mimboman 1": { lat: 3.8677617, lon: 11.5495196 }, // OSM node/9041324339
        "total mimboman 2": { lat: 3.8635950, lon: 11.5460723 }, // OSM node/9041317864
        "total mvan": { lat: 3.8283990, lon: 11.5178544 }, // OSM way/410040013
        "total ngousso": { lat: 3.8979224, lon: 11.5497151 }, // OSM node/7241819636
        "total nkolbisson": { lat: 3.8730420, lon: 11.4567600 }, // OSM way/410262954
        "total nkolmesseng": { lat: 3.8844898, lon: 11.5568896 }, // OSM node/7241799622
        "total nkomkana": { lat: 3.8839746, lon: 11.4952448 }, // OSM way/237101756
        "total nkomo": { lat: 3.8480798, lon: 11.5535802 }, // OSM node/5128254854
        "total nsimeyong": { lat: 3.8345170, lon: 11.4944917 }, // OSM way/410213891
        "total odza": { lat: 3.7863497, lon: 11.5244642 }, // OSM node/4407233300
        "total okolo": { lat: 3.9411128, lon: 11.5182432 }, // OSM way/410580817
        "total olezoa": { lat: 3.8562821, lon: 11.5208842 }, // OSM way/410232554
        "total olympic": { lat: 3.8378142, lon: 11.4999041 }, // OSM node/9041111341
        "total tsinga": { lat: 3.8800308, lon: 11.5072955 }, // OSM way/410494163
        "total énergie": { lat: 3.9028633, lon: 11.5454577 }, // OSM node/7241827811
        "total énergies biyem-assi 2": { lat: 3.8491820, lon: 11.4864257 }, // OSM way/410066052
        "totalenergies": { lat: 3.8836878, lon: 11.5184297 }, // OSM way/410517513
        "totalenergies biyem-assi 1": { lat: 3.8484589, lon: 11.4864223 }, // OSM way/410066051
        "totalenergies biyem-assi 2": { lat: 3.8491601, lon: 11.4864276 }, // OSM way/1450293755
        "tradex (site 1)": { lat: 3.7951455, lon: 11.4931636 }, // OSM node/927194907
        "tradex (site 2)": { lat: 3.9052389, lon: 11.5610960 }, // OSM node/7241837427
        "tradex (site 3)": { lat: 3.8580151, lon: 11.4833547 }, // OSM node/13686742273
        "tradex (site 4)": { lat: 3.8550876, lon: 11.5476088 }, // OSM way/387105969
        "tradex (site 5)": { lat: 3.8438966, lon: 11.5014159 }, // OSM way/410215677
        "tradex (site 6)": { lat: 3.9509781, lon: 11.5267788 }, // OSM way/410582255
        "tradex (site 7)": { lat: 3.8598758, lon: 11.5916075 }, // OSM way/450119066
        "tradex bastos": { lat: 3.8830050, lon: 11.5126943 }, // OSM way/35897077
        "tradex damas": { lat: 3.8162954, lon: 11.4893396 }, // OSM way/410035455
        "tradex emana": { lat: 3.9264333, lon: 11.5202290 }, // OSM way/410579802
        "tradex mballa ii": { lat: 3.8959522, lon: 11.5227816 }, // OSM relation/6481984
        "tradex mbankolo": { lat: 3.8961256, lon: 11.4912362 }, // OSM way/410473916
        "tradex mendong": { lat: 3.8312989, lon: 11.4721592 }, // OSM node/10171194317
        "tradex mendong 2": { lat: 3.8264910, lon: 11.4709673 }, // OSM way/410056112
        "tradex nkolbikok": { lat: 3.8715682, lon: 11.4915085 }, // OSM way/236634488
        "tradex nkomo": { lat: 3.8415933, lon: 11.5514600 }, // OSM way/450117493
        "tradex nsam": { lat: 3.8234602, lon: 11.5083143 }, // OSM way/410020386
        "tradex simbock": { lat: 3.8264246, lon: 11.4709851 }, // OSM node/10171184318
        "tradex tsinga": { lat: 3.8798504, lon: 11.5019382 }, // OSM way/410485938
        // --- TRANSPORT ET GARES (31 lieux) ---
        "agence overline": { lat: 3.8162669, lon: 11.5133199 }, // OSM relation/20278045
        "agence tresor voyages": { lat: 3.8499978, lon: 11.4867672 }, // OSM way/192865340
        "amigo voyages": { lat: 3.9074822, lon: 11.5265042 }, // OSM node/5125881350
        "amour mezam express": { lat: 3.9553164, lon: 11.5282798 }, // OSM node/11374244569
        "amour mezam voyages": { lat: 3.8510403, lon: 11.4874751 }, // OSM way/425549015
        "binam voyages": { lat: 3.9081164, lon: 11.5293050 }, // OSM node/5112590483
        "carrefour simbock": { lat: 3.8216789, lon: 11.4721708 }, // OSM node/12872102201
        "central voyage": { lat: 3.8466203, lon: 11.5216342 }, // OSM way/192868539
        "charter": { lat: 3.8519019, lon: 11.4882560 }, // OSM way/192848610
        "danay express": { lat: 3.8208736, lon: 11.5151245 }, // OSM node/4381897490
        "finexs voyages": { lat: 3.8171393, lon: 11.5135891 }, // OSM node/4381907390
        "foden voyages": { lat: 3.8509277, lon: 11.4873141 }, // OSM way/425549021
        "garanti express company limited": { lat: 3.8281824, lon: 11.5088399 }, // OSM way/193523038
        "gare de mimboman": { lat: 3.8672531, lon: 11.5500650 }, // OSM node/5322013363
        "gare de nkoabang": { lat: 3.8620756, lon: 11.5857210 }, // OSM node/5321910314
        "gare de soa (bus)": { lat: 3.8661547, lon: 11.5225006 }, // OSM node/5321842457
        "gare routière d'olembé": { lat: 3.9588650, lon: 11.5373590 }, // OSM way/1244881252
        "gare routière de mimboman terminus": { lat: 3.8674430, lon: 11.5504500 }, // OSM way/192829440
        "gare routière touristique": { lat: 3.8731740, lon: 11.5257572 }, // OSM node/6310597550
        "gare routière yaoundé ouest": { lat: 3.8726067, lon: 11.4972004 }, // OSM node/5777057775
        "general express": { lat: 3.9042177, lon: 11.5261380 }, // OSM node/1103614025
        "general express voyages": { lat: 3.8487483, lon: 11.4858801 }, // OSM way/425549022
        "international line voyages": { lat: 3.8505084, lon: 11.4871004 }, // OSM way/425549023
        "la kribienne": { lat: 3.8243072, lon: 11.5165313 }, // OSM node/2267159067
        "ligne 12 a (site 1)": { lat: 3.8748834, lon: 11.4680408 }, // OSM node/7146422973
        "ligne 12 a (site 2)": { lat: 3.8715778, lon: 11.4684820 }, // OSM node/7146426292
        "ligne 12 a (site 3)": { lat: 3.8723732, lon: 11.4714693 }, // OSM node/7146435602
        "ligne 12 b": { lat: 3.8752554, lon: 11.4743172 }, // OSM node/7146440518
        "maryland express": { lat: 3.8518192, lon: 11.4882035 }, // OSM way/192847265
        "menoa voyages": { lat: 3.8491371, lon: 11.4868001 }, // OSM way/192878695
        "touristique express": { lat: 3.8201059, lon: 11.5153726 }, // OSM way/193559923
        // --- ADMINISTRATIONS ET DIPLOMATIE (97 lieux) ---
        "\\\"delegation regionale du centre(ministere des mines, l'industrie et du developpement technologique)\\\"": { lat: 3.8668533, lon: 11.5300678 }, // OSM node/7171321359
        "\\\"délégation régionale du centre, mindcaf\\\"": { lat: 3.9035576, lon: 11.5179607 }, // OSM way/533755130
        "\\\"ministère de l'economie, de la planification et de l'aménagement du territoire\\\"": { lat: 3.8637694, lon: 11.5139304 }, // OSM node/4406739144
        "\\\"ministère des petites et moyennes entreprises, de l'econie sociale et de l'artisanat\\\"": { lat: 3.8606267, lon: 11.5217329 }, // OSM node/9029826986
        "agence des normes et de la qualité - direction générale": { lat: 3.8967999, lon: 11.5080859 }, // OSM way/192688446
        "ambassade": { lat: 3.9190343, lon: 11.5741317 }, // OSM node/13288652141
        "ambassade d'algérie": { lat: 3.8994001, lon: 11.5090596 }, // OSM way/192686640
        "ambassade d'arabie saoudite": { lat: 3.9048992, lon: 11.5190037 }, // OSM way/908059188
        "ambassade d'israël": { lat: 3.8923868, lon: 11.5155253 }, // OSM node/6281650048
        "ambassade d'italie": { lat: 3.8941743, lon: 11.5167926 }, // OSM node/6344772290
        "ambassade d'égypte": { lat: 3.9000689, lon: 11.5114979 }, // OSM node/6281483985
        "ambassade de belgique": { lat: 3.8999224, lon: 11.5119459 }, // OSM node/6281477380
        "ambassade de côte d'ivoire": { lat: 3.8967732, lon: 11.5171603 }, // OSM node/6281498734
        "ambassade de côte d'ivoire au cameroun": { lat: 3.8994594, lon: 11.4973374 }, // OSM way/610479593
        "ambassade de france": { lat: 3.8500604, lon: 11.5132146 }, // OSM node/6281671298
        "ambassade de guinée équatoriale": { lat: 3.8961519, lon: 11.5153335 }, // OSM node/6281525686
        "ambassade de l'ordre de malte": { lat: 3.9142998, lon: 11.4972239 }, // OSM node/6281446599
        "ambassade de la république du congo": { lat: 3.8953319, lon: 11.5200463 }, // OSM way/192685962
        "ambassade de la république du sénégal à yaoundé": { lat: 3.8928040, lon: 11.5134044 }, // OSM way/193962131
        "ambassade de la république démocratique du congo": { lat: 3.8959454, lon: 11.5137563 }, // OSM node/6281523197
        "ambassade de la république fédérale d'allemagne": { lat: 3.8858497, lon: 11.5091174 }, // OSM node/1118469101
        "ambassade de la république fédérale d'allemagne - résidence": { lat: 3.8986175, lon: 11.5086454 }, // OSM node/9025220149
        "ambassade de la république populaire de chine au cameroun": { lat: 3.8978557, lon: 11.5096687 }, // OSM relation/9329693
        "ambassade de lybie": { lat: 3.8976391, lon: 11.4987816 }, // OSM node/6281462201
        "ambassade de russie": { lat: 3.8944828, lon: 11.5151411 }, // OSM node/6281554167
        "ambassade de république centrafricaine": { lat: 3.8943041, lon: 11.5173351 }, // OSM node/6281578963
        "ambassade de suisse": { lat: 3.8931849, lon: 11.5130361 }, // OSM node/6281578962
        "ambassade de tunisie": { lat: 3.8996379, lon: 11.5138523 }, // OSM node/6281456496
        "ambassade de turquie (site 1)": { lat: 3.8944690, lon: 11.5146826 }, // OSM node/3649390141
        "ambassade de turquie (site 2)": { lat: 3.8915773, lon: 11.5174169 }, // OSM node/6281656446
        "ambassade des états-unís d'amérique": { lat: 3.9000736, lon: 11.4991987 }, // OSM node/6281453705
        "ambassade du brésil": { lat: 3.8982987, lon: 11.5070736 }, // OSM node/6281679254
        "ambassade du canada": { lat: 3.8980358, lon: 11.5006773 }, // OSM node/4347573153
        "ambassade du congo brazzaville": { lat: 3.8876723, lon: 11.5135678 }, // OSM node/5582253421
        "ambassade du gabon": { lat: 3.8943676, lon: 11.5192410 }, // OSM node/2283552276
        "ambassade du japon": { lat: 3.8972009, lon: 11.5119834 }, // OSM node/6281466742
        "ambassade du liberia": { lat: 3.8938867, lon: 11.5139247 }, // OSM node/6281549302
        "ambassade du libéria": { lat: 3.8966620, lon: 11.5186396 }, // OSM way/218250589
        "ambassade du maroc": { lat: 3.8937569, lon: 11.5197745 }, // OSM node/6281662344
        "ambassade du nigeria": { lat: 3.8899155, lon: 11.5143377 }, // OSM node/6281654820
        "ambassade du nigéria": { lat: 3.8648119, lon: 11.5226378 }, // OSM node/6310583437
        "ambassade du tchad": { lat: 3.8912086, lon: 11.5154897 }, // OSM node/6281654790
        "ambassade d’espagne": { lat: 3.8944312, lon: 11.5138140 }, // OSM node/6281529761
        "ambassade nigeria": { lat: 3.8947035, lon: 11.5075826 }, // OSM node/6281515132
        "assemblée nationale": { lat: 3.8570000, lon: 11.5096835 }, // OSM way/1365331759
        "british high commission": { lat: 3.8767165, lon: 11.5174451 }, // OSM node/6315763181
        "bureaux du gouverneur et préfecture du mfoundi": { lat: 3.8819676, lon: 11.5175477 }, // OSM node/6311081058
        "consulat de la république de malte": { lat: 3.8734744, lon: 11.5180296 }, // OSM way/188699698
        "consulat de la république fédérale d'allemange": { lat: 3.8736206, lon: 11.5179898 }, // OSM node/3662838748
        "consulat honoraire du benin": { lat: 3.9095273, lon: 11.5607520 }, // OSM way/192010608
        "consulat honoraire du niger": { lat: 3.8866694, lon: 11.5066367 }, // OSM way/193961588
        "consulat pologne": { lat: 3.8866494, lon: 11.5044947 }, // OSM node/6316081652
        "direction générale des douanes": { lat: 3.8988386, lon: 11.5098242 }, // OSM node/6660600175
        "délégation de l'union européenne": { lat: 3.8830318, lon: 11.5198326 }, // OSM way/192777744
        "délégation régionale de la santé publique": { lat: 3.8799020, lon: 11.5164806 }, // OSM node/4990494828
        "délégation régionale des travaux publics du centre": { lat: 3.8629192, lon: 11.5124823 }, // OSM way/846066063
        "délégation régionale du centre": { lat: 3.8607256, lon: 11.5044645 }, // OSM way/192846899
        "délégation régionale du centre elecam": { lat: 3.8824657, lon: 11.5167990 }, // OSM node/6352237649
        "haut-commissariat d'afrique du sud (site 1)": { lat: 3.9005834, lon: 11.5113464 }, // OSM node/6281498733
        "haut-commissariat d'afrique du sud (site 2)": { lat: 3.8967406, lon: 11.5149043 }, // OSM node/6281525687
        "haut-commissariat d'inde": { lat: 3.8940057, lon: 11.5202215 }, // OSM way/763321730
        "high commission of canada in cameroon": { lat: 3.8991008, lon: 11.5104896 }, // OSM node/4751610524
        "italian embassy": { lat: 3.8991778, lon: 11.4995956 }, // OSM node/6281454734
        "ministere de l'eau et de l'énergie": { lat: 3.8824869, lon: 11.5390479 }, // OSM node/7171373427
        "ministère": { lat: 3.8672748, lon: 11.5141413 }, // OSM node/5985283085
        "ministère de l'eau et de l'energie": { lat: 3.8607244, lon: 11.5218227 }, // OSM node/9029826987
        "ministère de l'emploi et de la formation professionnelle": { lat: 3.8825042, lon: 11.5177515 }, // OSM node/6311081059
        "ministère de l'enseignement secondaire": { lat: 3.8668143, lon: 11.5123804 }, // OSM node/6305590848
        "ministère de l'enseignement supérieur": { lat: 3.8670652, lon: 11.5141862 }, // OSM node/5580951236
        "ministère de l'habitat et du développement urbain (site 1)": { lat: 3.8605893, lon: 11.5219810 }, // OSM node/9029826988
        "ministère de l'habitat et du développement urbain (site 2)": { lat: 3.9070950, lon: 11.5117651 }, // OSM way/192021492
        "ministère de l'éducation de base": { lat: 3.8666678, lon: 11.5126197 }, // OSM node/6305590853
        "ministère de la communication": { lat: 3.8718922, lon: 11.5182611 }, // OSM node/6308327802
        "ministère de la fonction publique et de la réforme administrative": { lat: 3.8669535, lon: 11.5121832 }, // OSM node/6305590847
        "ministère de la santé publique": { lat: 3.8675101, lon: 11.5131086 }, // OSM node/6308090901
        "ministère des affaires etrangères": { lat: 3.8787777, lon: 11.5151578 }, // OSM node/6310782595
        "ministère des affaires sociales délégation regionale": { lat: 3.8783549, lon: 11.5239058 }, // OSM node/6316023394
        "ministère des domaines du cadastre et des affaires foncières": { lat: 3.8671776, lon: 11.5142848 }, // OSM node/5580951235
        "ministère des marchés publics": { lat: 3.8704725, lon: 11.5165727 }, // OSM node/6308151485
        "ministère des marchés publics bâtiment b": { lat: 3.8710686, lon: 11.5159634 }, // OSM node/8460981217
        "Palais de l'Unité": { lat: 3.911518825, lon: 11.514538100000001 },
        "Palais des Congrès de Yaoundé": { lat: 3.8912790750000004, lon: 11.500688375 },
        "Ministère des Finances": { lat: 3.8624453, lon: 11.5150141 },
        "Ministère de la Justice": { lat: 3.861775333333334, lon: 11.515352291666666 },
        "Ministère du Travail et de la Sécurité Sociale": { lat: 3.8630065100000004, lon: 11.514545649999999 },
        "Ministère de l'Administration Territoriale et de la Décentralisation": { lat: 3.8786047538461537, lon: 11.526490915384615 },
"Ministère de l’Agriculture et du Développement Rural": { lat: 3.8611847875, lon: 11.5145224125 },
"Ministère de la Promotion de la Femme et de la Famille": { lat: 3.8601753299999997, lon: 11.51522143 },
"Ministère de l’Environnement, de la Protection de la Nature et du Développement Durable": { lat: 3.8672748, lon: 11.5141413 },
"Délégation Générale à la Sûreté Nationale": { lat: 3.881069582191781, lon: 11.517592789041094 },
"Conseil Economique et Social": { lat: 3.904322645454545, lon: 11.517447518181818 },
        "ministère des postes et télécommunications délégation regionale": { lat: 3.8750326, lon: 11.5175913 }, // OSM node/6308170740
        "ministère des sports et de l'éducation physique": { lat: 3.8582047, lon: 11.5188187 }, // OSM way/192839056
        "ministère des transports": { lat: 3.8589169, lon: 11.5193849 }, // OSM relation/2910956
        "ministère des travaux publics": { lat: 3.8604902, lon: 11.5219072 }, // OSM node/9029826985
        "ministères des postes et des télécommunications": { lat: 3.8658630, lon: 11.5127358 }, // OSM node/6305613709
        "nonciature apostolique": { lat: 3.9147178, lon: 11.4931448 }, // OSM node/2283406713
        "prefecture de yaoundé": { lat: 3.8819315, lon: 11.5157023 }, // OSM node/6352237650
        "premier ministère": { lat: 3.8656917, lon: 11.5145355 }, // OSM node/6308090383
        "république centrafricaine": { lat: 3.8922989, lon: 11.5212154 }, // OSM node/5580858222
        "résidence de l'ambassade de suisse": { lat: 3.8981271, lon: 11.5014542 }, // OSM node/8865813827
        "résidence du nigeria": { lat: 3.8939742, lon: 11.5075579 }, // OSM node/6565485588
        "secrétariat général du ministère de l'économie de la planification et de l'aménagement du territoire": { lat: 3.8812258, lon: 11.5370599 }, // OSM node/7171373426
        "sous préfecture yaoundé 5em": { lat: 3.8933331, lon: 11.5673003 }, // OSM node/7211219040
        "sous-préfecture de nkolbisson": { lat: 3.8529425, lon: 11.4502482 }, // OSM node/7164825485
        "sous-préfecture de yaoundé 2": { lat: 3.8867757, lon: 11.5009185 }, // OSM way/348381442
        "sous-préfecture de yaoundé 3": { lat: 3.8335104, lon: 11.5066176 }, // OSM way/193526629
        "u.s. embassy in cameroon": { lat: 3.9000343, lon: 11.4992130 }, // OSM way/192688261
        // --- ENTREPRISES, SIÈGES ET ORGANISMES (390 lieux) ---
        "brasseries du cameroun": { lat: 3.8407031, lon: 11.5138711 }, // OSM way/410045884
        "camair-co": { lat: 3.8651819, lon: 11.5217936 }, // OSM node/6310583612
        "hysacam": { lat: 3.8692589, lon: 11.5266484 }, // OSM node/6310651180
        "1 task 1 job": { lat: 3.8881359, lon: 11.5058177 }, // OSM node/6316081666
        "3g": { lat: 3.8751587, lon: 11.5502523 }, // OSM node/8407687017
        "\"ad consultant( assistance comptable, calcul des tva)\"": { lat: 3.8860995, lon: 11.5339042 }, // OSM node/7174549269
        "\"association d'etudiants, campus presse\"": { lat: 3.9676357, lon: 11.5930811 }, // OSM node/2998038842
        "\"mtn, agence ngousso\"": { lat: 3.8947675, lon: 11.5493923 }, // OSM node/5125866585
        "\"programme conjoint - minsante, aids\" (site 1)": { lat: 3.8891366, lon: 11.5376688 }, // OSM node/7206099846
        "\"société coopérative des femmes enragées dans la transformation, distribution et services\"": { lat: 3.8723160, lon: 11.4798147 }, // OSM node/7156059994
        "\"tracopres sarl import-export (tp, commerce générale, énergie solaire )\"": { lat: 3.8997617, lon: 11.5515140 }, // OSM node/7174558963
        "acassad": { lat: 3.8932245, lon: 11.5481082 }, // OSM node/7206052342
        "acibadem": { lat: 3.8955587, lon: 11.5073074 }, // OSM node/11578939514
        "action contre la faim (site 1)": { lat: 3.8903545, lon: 11.5054478 }, // OSM node/5239170422
        "action contre la faim (site 2)": { lat: 3.8916191, lon: 11.5041134 }, // OSM node/8676721942
        "aer": { lat: 3.8844496, lon: 11.5171413 }, // OSM node/6311082104
        "afoup": { lat: 3.8479188, lon: 11.5217044 }, // OSM node/5937472356
        "africa tech solar": { lat: 3.8736890, lon: 11.5402131 }, // OSM node/6796519986
        "african developement foundation": { lat: 3.8858184, lon: 11.5089170 }, // OSM node/6281669221
        "african initiative for relief & development (aird)": { lat: 3.8942014, lon: 11.5210163 }, // OSM node/4355543198
        "afroleadership": { lat: 3.8349440, lon: 11.4866699 }, // OSM node/2547656309
        "agence camerounaise des eaux (cde)": { lat: 3.8653166, lon: 11.5039888 }, // OSM way/192820730
        "agence cde tzinga": { lat: 3.8852016, lon: 11.5013190 }, // OSM node/6316081624
        "agence humanitaire africaine": { lat: 3.8916439, lon: 11.5026118 }, // OSM way/192729480
        "agence immobilière": { lat: 3.8919503, lon: 11.5670972 }, // OSM node/7174624375
        "agence immobilière dynamique sarl": { lat: 3.8990714, lon: 11.5482580 }, // OSM node/7174558968
        "agence intergouvernementale panafricaine": { lat: 3.8854667, lon: 11.5365212 }, // OSM node/7206106161
        "agence italienne pour la cooperation au developpement (aics)": { lat: 3.8960971, lon: 11.5058473 }, // OSM node/6658147670
        "agro pme": { lat: 3.9018883, lon: 11.5544350 }, // OSM node/7174558969
        "aha cameroon (site 1)": { lat: 3.8905991, lon: 11.5404087 }, // OSM node/7206099847
        "airfrance eurovoyage": { lat: 3.8852270, lon: 11.5359865 }, // OSM node/7146368751
        "ajedes": { lat: 3.8712969, lon: 11.5349951 }, // OSM node/7206015577
        "altechs engineering": { lat: 3.8999497, lon: 11.5540575 }, // OSM node/7174558961
        "ampack emballage": { lat: 3.8796337, lon: 11.5360079 }, // OSM node/7174541981
        "anaproc internationale": { lat: 3.9000162, lon: 11.5531687 }, // OSM node/7206070575
        "apoce company ltd": { lat: 3.9045372, lon: 11.5433633 }, // OSM node/7174614299
        "aqua services": { lat: 3.8729473, lon: 11.5405862 }, // OSM node/7174557757
        "arab constructors cameroons ltd": { lat: 3.7871861, lon: 11.4221461 }, // OSM way/516431957
        "arescam": { lat: 3.9023814, lon: 11.5122091 }, // OSM way/192022736
        "arsofed": { lat: 3.8809267, lon: 11.5473723 }, // OSM node/7206108561
        "ascoma cameron": { lat: 3.8769179, lon: 11.5162682 }, // OSM node/7069824824
        "asky- ethiopian": { lat: 3.8853769, lon: 11.5082914 }, // OSM node/6339603636
        "association camerounaise pour l'evaluation environnementale": { lat: 3.8931803, lon: 11.5089176 }, // OSM way/193961647
        "association camerounaise pour le marketing social": { lat: 3.8980789, lon: 11.5200091 }, // OSM way/217233910
        "association de la jeunesse camerounaise pour le développement": { lat: 3.9052918, lon: 11.5126148 }, // OSM way/192018325
        "association de la sainte face de jésus au cameroun": { lat: 3.8852858, lon: 11.5145991 }, // OSM way/192783926
        "association des personnes handicapées et lepreux blanchis du cameroun": { lat: 3.9014211, lon: 11.5223456 }, // OSM way/192017986
        "association nationale des etablissement de microfinances du cameroun": { lat: 3.8849113, lon: 11.5168288 }, // OSM node/6311082105
        "association pour le développement local": { lat: 3.8867608, lon: 11.5105132 }, // OSM way/193961827
        "association santé pour enfants scolarisés": { lat: 3.8846584, lon: 11.5180090 }, // OSM node/6311082089
        "aura": { lat: 3.8679538, lon: 11.5261374 }, // OSM node/7174590812
        "aura cameroun - siège social": { lat: 3.8485194, lon: 11.5210041 }, // OSM node/4470347543
        "autorite du bassin du niger": { lat: 3.8740551, lon: 11.5256473 }, // OSM node/6310626529
        "avenue info": { lat: 3.8325027, lon: 11.4884325 }, // OSM node/9023485629
        "avenue-info": { lat: 3.8324944, lon: 11.4884423 }, // OSM node/8622324309
        "balaji": { lat: 3.8939616, lon: 11.5084597 }, // OSM node/6339640106
        "banque mondiale": { lat: 3.8877924, lon: 11.5067921 }, // OSM node/6316023152
        "bejon immo": { lat: 3.8740923, lon: 11.4124497 }, // OSM node/7156531499
        "belgocam.sa": { lat: 3.9009699, lon: 11.5578614 }, // OSM node/7174617738
        "bercotech (site 1)": { lat: 3.8697921, lon: 11.5347185 }, // OSM node/7174557747
        "bercotech (site 2)": { lat: 3.8716656, lon: 11.5351434 }, // OSM node/7174557751
        "bertrand telecom": { lat: 3.8767593, lon: 11.4511243 }, // OSM node/7169015486
        "bet la bande passante": { lat: 3.9100531, lon: 11.5657375 }, // OSM node/9926352318
        "bethanie viacam [entreprises, sièges et organismes]": { lat: 3.8958168, lon: 11.5685324 }, // OSM node/7168860265
        "bijouterie chez maguette": { lat: 3.8699280, lon: 11.5353230 }, // OSM node/7174557755
        "bijouterie dubaï": { lat: 3.8726651, lon: 11.5401778 }, // OSM node/7174557762
        "bijouterie elegance": { lat: 3.8715656, lon: 11.5356085 }, // OSM node/7174557760
        "bijouterie les alliances": { lat: 3.8717112, lon: 11.5401760 }, // OSM node/7174557763
        "bijouterie samba": { lat: 3.8700521, lon: 11.5380477 }, // OSM node/7174557745
        "bijouterie touba bebel": { lat: 3.8705168, lon: 11.5344161 }, // OSM node/7174557752
        "bijouterie wadane": { lat: 3.8694756, lon: 11.5370973 }, // OSM node/7174557744
        "bk informatique": { lat: 3.8737558, lon: 11.5385748 }, // OSM node/7174557767
        "bloosat": { lat: 3.8971992, lon: 11.5209273 }, // OSM way/218250606
        "bng sarl": { lat: 3.8795369, lon: 11.5235775 }, // OSM node/13835122849
        "bohen &co": { lat: 3.8746275, lon: 11.5383367 }, // OSM node/7174557769
        "bolloré": { lat: 3.8719123, lon: 11.5176496 }, // OSM node/7069681912
        "british american tobaco company": { lat: 3.8906294, lon: 11.5104991 }, // OSM node/3953713441
        "builders in surance group sarl": { lat: 3.8806310, lon: 11.5389495 }, // OSM node/7174541980
        "bureau d'étude et de negoce la satisfaction": { lat: 3.8754602, lon: 11.5402132 }, // OSM node/7174557770
        "bureau de poste": { lat: 3.8569828, lon: 11.5032062 }, // OSM node/11752634076
        "bureau de renseignement d'issba": { lat: 3.8821299, lon: 11.5386534 }, // OSM node/7206074358
        "bureau unicef": { lat: 3.8948280, lon: 11.5133058 }, // OSM node/6130738788
        "business center": { lat: 3.8889945, lon: 11.5349892 }, // OSM node/7174549266
        "c&k mining incorporation cameroon": { lat: 3.8985746, lon: 11.4990815 }, // OSM node/5951564971
        "c.i.b.k": { lat: 3.8728986, lon: 11.4547951 }, // OSM node/7156552063
        "cabecomb sarl": { lat: 3.8710486, lon: 11.5343894 }, // OSM node/7174557753
        "cabinet exacoges": { lat: 3.8732374, lon: 11.5377306 }, // OSM node/7174557765
        "cabinet hosni": { lat: 3.8723551, lon: 11.5363915 }, // OSM node/7174557749
        "cameroon engineering sa": { lat: 3.8836884, lon: 11.5401931 }, // OSM node/7174549268
        "cameroon national association for family welfare": { lat: 3.8922144, lon: 11.5070177 }, // OSM way/458937762
        "cameroon roots and tuber engineering": { lat: 3.8759428, lon: 11.5321909 }, // OSM node/7174540813
        "cameroun entreprise développement": { lat: 3.8805047, lon: 11.5259408 }, // OSM node/3584352161
        "cameroun sarl": { lat: 3.8769912, lon: 11.4513660 }, // OSM node/7156560995
        "camtel": { lat: 3.8617918, lon: 11.5196265 }, // OSM node/13609686411
        "camtel - direction entreprise": { lat: 3.8644446, lon: 11.5222992 }, // OSM node/6310583433
        "camtel agence commerciale de ngousso": { lat: 3.9074212, lon: 11.5425117 }, // OSM node/7232477369
        "camtel biyem assi": { lat: 3.8344631, lon: 11.4854633 }, // OSM way/410054645
        "camtel zamengoué": { lat: 3.9457722, lon: 11.4450462 }, // OSM node/5804405553
        "camwater mvog-ada": { lat: 3.8677967, lon: 11.5320772 }, // OSM node/5698934021
        "canal +": { lat: 3.8672294, lon: 11.5170175 }, // OSM node/11465361557
        "canal 2": { lat: 3.9130639, lon: 11.5262134 }, // OSM way/410544907
        "canal shopping international sarl": { lat: 3.8698846, lon: 11.5337713 }, // OSM node/7174557746
        "canal+": { lat: 3.8490578, lon: 11.4867047 }, // OSM way/222103409
        "caon-fed cooperation cameroun-ue": { lat: 3.8824547, lon: 11.5194842 }, // OSM node/6315935445
        "caserne mbankomo": { lat: 3.7837226, lon: 11.3944664 }, // OSM way/516176438
        "catholic relief services": { lat: 3.8920789, lon: 11.5041359 }, // OSM way/193961674
        "cde agence etoudi": { lat: 3.9090859, lon: 11.5246562 }, // OSM node/6689827015
        "cec prom mature": { lat: 3.8762005, lon: 11.5316464 }, // OSM node/7174540814
        "cellule d'appui à la maîtrise de l'ouvrage": { lat: 3.8823921, lon: 11.5366935 }, // OSM node/7174611593
        "centre de coopération internationale en recherche agronomique pour le développement": { lat: 3.8786132, lon: 11.5248701 }, // OSM node/6316023393
        "centre des services eser": { lat: 3.8708171, lon: 11.5392411 }, // OSM node/7174557743
        "centre international de la recherche de de documentation sur les traditions et les langues africaines": { lat: 3.8958410, lon: 11.5170285 }, // OSM way/192688701
        "centre pour l'environnement et le développement": { lat: 3.8940976, lon: 11.5067076 }, // OSM way/192686792
        "centre pour les droits de l'homme et la démocratie en afrique centrale": { lat: 3.8980364, lon: 11.5000330 }, // OSM node/5955128397
        "centre technique de la foret communale": { lat: 3.8845945, lon: 11.5124740 }, // OSM way/192777023
        "china harbour engineering": { lat: 3.8993128, lon: 11.4992265 }, // OSM node/5951564980
        "cifor-icraf": { lat: 3.8877938, lon: 11.5079597 }, // OSM way/193961605
        "city trust credit ford s.a": { lat: 3.8585716, lon: 11.4930894 }, // OSM node/4362699957
        "comité international de la croix- rouge": { lat: 3.8955705, lon: 11.5154661 }, // OSM way/192685764
        "commission des forets d'afrique centrale": { lat: 3.8854583, lon: 11.5118944 }, // OSM way/192777809
        "community agricultural development cad cameroon": { lat: 3.8828894, lon: 11.5383620 }, // OSM node/7174549271
        "conféderation nationale des artisants du cameroun": { lat: 3.8991192, lon: 11.5222358 }, // OSM way/220995012
        "conférence panafricaine coopérative": { lat: 3.8886912, lon: 11.5057902 }, // OSM node/6316081667
        "congo basin institute": { lat: 3.8640716, lon: 11.4618555 }, // OSM way/192832260
        "cooperative for substainable development of edible mushrooms(coopdem-ca)": { lat: 3.8623472, lon: 11.5244725 }, // OSM node/7168858886
        "coopération cameroun fida": { lat: 3.8930715, lon: 11.5206343 }, // OSM node/6658174730
        "coopérative agropastorale": { lat: 3.8727317, lon: 11.4615263 }, // OSM node/7156055095
        "crtv (site 2)": { lat: 3.9014534, lon: 11.5202756 }, // OSM way/1431523418
        "crédit mutuel communautaire": { lat: 3.7881689, lon: 11.4014240 }, // OSM way/210970170
        "danish refugee council cameroon": { lat: 3.8985677, lon: 11.5106702 }, // OSM node/13883833770
        "denis télécom": { lat: 3.8975976, lon: 11.4547431 }, // OSM node/7168990998
        "direction des affaires sociales culturelles et sportives de la ville de yaoundé": { lat: 3.8570118, lon: 11.5200758 }, // OSM node/11140944305
        "direction générale des impôts - centre régionale des impôts du centre 1": { lat: 3.8869736, lon: 11.5374895 }, // OSM node/7174549273
        "direction générale trésor et de la coopération financière et monétaire": { lat: 3.8554493, lon: 11.5025312 }, // OSM node/11752608552
        "djini voyages": { lat: 3.8663855, lon: 11.5296303 }, // OSM node/7146391910
        "dmh": { lat: 3.8840813, lon: 11.4967345 }, // OSM node/14390716302
        "donewell association of women entrepreneurs & youth empowerment": { lat: 3.8828067, lon: 11.5383610 }, // OSM node/7206074359
        "drc embassey for visa": { lat: 3.8960013, lon: 11.5134481 }, // OSM node/6363288685
        "dubaï internationale services": { lat: 3.8737677, lon: 11.5386790 }, // OSM node/7174557768
        "earthworm": { lat: 3.8892693, lon: 11.5363715 }, // OSM node/7174549272
        "ecole national superieur polytechnique": { lat: 3.8623773, lon: 11.4998853 }, // OSM node/5937627533
        "ecss sarl": { lat: 3.8904461, lon: 11.5133782 }, // OSM node/7899655885
        "edelth": { lat: 3.8714959, lon: 11.5308374 }, // OSM node/7174607762
        "efficiency travel agency": { lat: 3.8945185, lon: 11.5488668 }, // OSM node/7146383501
        "el panza": { lat: 3.8949818, lon: 11.5490489 }, // OSM node/7146368349
        "emida international": { lat: 3.8844938, lon: 11.5145758 }, // OSM node/6310781569
        "emma services": { lat: 3.8725951, lon: 11.4552216 }, // OSM node/7156552062
        "eneo (site 1)": { lat: 3.8856793, lon: 11.5169790 }, // OSM node/6311082088
        "eneo (site 2)": { lat: 3.7883718, lon: 11.4010538 }, // OSM way/210970179
        "eneo - espace client centre": { lat: 3.8596580, lon: 11.5205926 }, // OSM way/192839168
        "entrepôt ficr": { lat: 3.8551558, lon: 11.5033347 }, // OSM node/6270466386
        "ere développement": { lat: 3.8684322, lon: 11.5488188 }, // OSM way/192832867
        "estrellas travel agency": { lat: 3.8821121, lon: 11.5160577 }, // OSM node/6339598133
        "ets accessoires et tôles du cameroun": { lat: 3.8923551, lon: 11.4561954 }, // OSM node/7156532977
        "ets beed engineering": { lat: 3.8717751, lon: 11.4743762 }, // OSM node/7156554902
        "ets esso": { lat: 3.7883196, lon: 11.4054166 }, // OSM way/390422708
        "ets journal l'epervier": { lat: 3.8772357, lon: 11.4841397 }, // OSM node/7162105265
        "ets la fierté": { lat: 3.8996176, lon: 11.5520972 }, // OSM node/7174558962
        "ets le bâtisseur": { lat: 3.8997825, lon: 11.4513899 }, // OSM node/7156486850
        "ets le processeur": { lat: 3.8557783, lon: 11.5050210 }, // OSM node/13800714185
        "ets s.t.em travaux publics": { lat: 3.8837540, lon: 11.5565107 }, // OSM node/7174635714
        "ets t.t.b": { lat: 3.8718510, lon: 11.4815039 }, // OSM node/7156486722
        "ets vision plomberie": { lat: 3.8779628, lon: 11.5399988 }, // OSM node/7174541982
        "ets yonkeu jean": { lat: 3.8771557, lon: 11.4646421 }, // OSM node/7156531632
        "ets. samuela & killian": { lat: 3.8784658, lon: 11.5498999 }, // OSM node/7174581841
        "everest pneumatic": { lat: 3.9018831, lon: 11.5636157 }, // OSM node/3409516099
        "evolving consulting": { lat: 3.8684271, lon: 11.5275620 }, // OSM node/7174590809
        "express union": { lat: 3.7907102, lon: 11.3980157 }, // OSM way/516176432
        "extractive industries transparency initiative (eiti)": { lat: 3.8879976, lon: 11.5075256 }, // OSM node/13017200256
        "fabspace": { lat: 3.8635648, lon: 11.4994305 }, // OSM node/5911775500
        "fally lands sarl": { lat: 3.8833476, lon: 11.5514411 }, // OSM node/7174616509
        "falone télécom": { lat: 3.8742704, lon: 11.5403304 }, // OSM node/7232444168
        "ferme avicole de benebalot": { lat: 3.7152467, lon: 11.5654027 }, // OSM node/7930897285
        "first business and travel service": { lat: 3.8787416, lon: 11.5487874 }, // OSM node/7146377059
        "fne mvolye": { lat: 3.8407015, lon: 11.4979180 }, // OSM node/8593008116
        "fokou soa": { lat: 3.9613313, lon: 11.5943407 }, // OSM node/13005431476
        "fondation addy russel": { lat: 3.8709678, lon: 11.5337601 }, // OSM node/7206015576
        "fondation medicale frantz fanon": { lat: 3.8884271, lon: 11.5161404 }, // OSM way/193965673
        "fondation paul ango ele de géopolitique en afrique centrale": { lat: 3.8775071, lon: 11.5177399 }, // OSM node/2033496393
        "fondation pour l'environnement et le le développement au cameroun": { lat: 3.8839913, lon: 11.5128660 }, // OSM node/6337678488
        "fonds des nations unies pour l'enfance": { lat: 3.8830327, lon: 11.5130684 }, // OSM node/6310781583
        "fonds des nations unies pour la population (unfpa)": { lat: 3.8985140, lon: 11.5061565 }, // OSM way/192686610
        "forest governance facility": { lat: 3.8845741, lon: 11.5158673 }, // OSM node/6311082106
        "foundation bandjoun": { lat: 3.8799940, lon: 11.5247655 }, // OSM node/6316023390
        "futura sarl": { lat: 3.8995392, lon: 11.4513949 }, // OSM node/7156486849
        "fédération de la croix rouge": { lat: 3.8951123, lon: 11.4968113 }, // OSM node/6130752990
        "g.e.ge.p s.c.i.": { lat: 3.8735653, lon: 11.5381433 }, // OSM node/7174557764
        "genie construction btp": { lat: 3.9004193, lon: 11.5473480 }, // OSM node/7174620088
        "geomatic strategy": { lat: 3.8970396, lon: 11.5212754 }, // OSM node/6479641085
        "gic bio & sante": { lat: 3.8898501, lon: 11.5438316 }, // OSM node/7168848500
        "gifted mom": { lat: 3.8631320, lon: 11.4985516 }, // OSM node/5937627532
        "giz bureau régional": { lat: 3.8952171, lon: 11.5151609 }, // OSM way/192687227
        "giz profe": { lat: 3.8977433, lon: 11.4974866 }, // OSM way/941494469
        "global business and travel services": { lat: 3.8624951, lon: 11.5298550 }, // OSM node/7146390853
        "global development consulting": { lat: 3.8789631, lon: 11.5495962 }, // OSM node/7174581839
        "global fund rund 9 malaria projet": { lat: 3.8943931, lon: 11.5035754 }, // OSM node/6337756498
        "global water partnership central africa": { lat: 3.8922521, lon: 11.5186968 }, // OSM way/458934750
        "gravité consulting": { lat: 3.8531355, lon: 11.4977069 }, // OSM node/11933037990
        "group queen k ines": { lat: 3.8767309, lon: 11.5471253 }, // OSM node/7206087877
        "groupe anecdote": { lat: 3.8278014, lon: 11.5076914 }, // OSM way/193523121
        "groupe certidake btp": { lat: 3.8935906, lon: 11.4562500 }, // OSM node/7156532976
        "groupe europe-afrique": { lat: 3.8723049, lon: 11.5363561 }, // OSM node/7174557748
        "groupe kim": { lat: 3.8871347, lon: 11.5613254 }, // OSM node/7174591030
        "haut comissaria aux réfugiés": { lat: 3.8913616, lon: 11.5066074 }, // OSM node/8676721941
        "haut commissariat des nations unies pour les refugiés": { lat: 3.8914348, lon: 11.5065762 }, // OSM way/193962468
        "helen keller international": { lat: 3.8860027, lon: 11.5120046 }, // OSM way/192777693
        "henri direction régionale": { lat: 3.8764299, lon: 11.5440717 }, // OSM node/7174591024
        "iccsoft": { lat: 3.8688832, lon: 11.5197750 }, // OSM node/5851243886
        "icône travel": { lat: 3.8714333, lon: 11.5352865 }, // OSM node/7146372942
        "im buster": { lat: 3.8556938, lon: 11.5049554 }, // OSM node/13800714183
        "imo conseil": { lat: 3.8762834, lon: 11.5318183 }, // OSM node/7174540810
        "inso": { lat: 3.8989283, lon: 11.5081714 }, // OSM way/192688218
        "installation de panneaux solaires": { lat: 3.8716464, lon: 11.5358887 }, // OSM node/7174557761
        "institut de la francophonie pour la gouvernance universitaire": { lat: 3.8586288, lon: 11.4986836 }, // OSM node/5632367728
        "institut de recherche pour le développement": { lat: 3.8785877, lon: 11.5246247 }, // OSM node/6316023392
        "institut de recherches médicales et d'etudes des plantes médicinales": { lat: 3.8609067, lon: 11.5054336 }, // OSM way/192839752
        "institut panafricain de developpement": { lat: 3.8890352, lon: 11.5058277 }, // OSM way/193964542
        "institut régionale de coopération developpement alsace": { lat: 3.8854355, lon: 11.5095793 }, // OSM way/192783253
        "institut superieur de formation aux metiers des télécommunocation": { lat: 3.8178844, lon: 11.5591004 }, // OSM node/5937556330
        "international medical corps": { lat: 3.8934466, lon: 11.5053070 }, // OSM way/193964958
        "international protection &service": { lat: 3.9011927, lon: 11.5509903 }, // OSM node/7174558965
        "international travel agency": { lat: 3.8919011, lon: 11.5113612 }, // OSM node/6339631274
        "irad": { lat: 3.8658897, lon: 11.4609946 }, // OSM node/7165542957
        "islamic help": { lat: 3.9015715, lon: 11.5225620 }, // OSM node/11933191870
        "istanbul mobilier": { lat: 3.8850694, lon: 11.5357788 }, // OSM node/7174549267
        "itkola": { lat: 3.8479048, lon: 11.5216729 }, // OSM node/5937472355
        "jeunesse volontaire des nations unies pour la protection des droits de l'homme": { lat: 3.9660401, lon: 11.5936487 }, // OSM node/2997572589
        "jmn": { lat: 3.8921847, lon: 11.5153322 }, // OSM node/7171172686
        "kema immobilier (vente et location des immeubles )": { lat: 3.8996191, lon: 11.5476671 }, // OSM node/7174558964
        "kemma immobilier": { lat: 3.8996855, lon: 11.5476979 }, // OSM node/7174558966
        "khpc kikot-mbebe hydropower company": { lat: 3.8909821, lon: 11.5133370 }, // OSM node/13450295071
        "le phénix sarl": { lat: 3.8716671, lon: 11.5403967 }, // OSM node/7174557754
        "lead cameroun": { lat: 3.8651249, lon: 11.5317549 }, // OSM node/7206087864
        "les carrières du camer e2mr africa consulting": { lat: 3.8979764, lon: 11.4497319 }, // OSM node/7156486848
        "lyseprod": { lat: 3.8556020, lon: 11.5015646 }, // OSM node/11752619919
        "maag btp": { lat: 3.9260223, lon: 11.5570486 }, // OSM way/763117595
        "maison de l'eau": { lat: 3.9005895, lon: 11.5546605 }, // OSM node/7174558967
        "maison de la radio crtv": { lat: 3.8778545, lon: 11.5150049 }, // OSM node/6311130215
        "maison de nazareth": { lat: 3.8726398, lon: 11.4564805 }, // OSM node/7156570490
        "maison des peintures delta": { lat: 3.8718501, lon: 11.4808676 }, // OSM node/7156486723
        "margic fm": { lat: 3.8749289, lon: 11.5433968 }, // OSM node/7232477525
        "matiere travaux publics": { lat: 3.8822203, lon: 11.5384450 }, // OSM node/7174611592
        "medicalex sarl": { lat: 3.8782845, lon: 11.5477354 }, // OSM node/7174581843
        "mk gorgeous events ( full service design and coordination )": { lat: 3.8870414, lon: 11.5467066 }, // OSM node/7174622994
        "ml consulting group": { lat: 3.8721162, lon: 11.5042954 }, // OSM node/7830036990
        "mpabat btp": { lat: 3.8778244, lon: 11.5326782 }, // OSM node/7174540811
        "mtn cameroun": { lat: 3.8704926, lon: 11.5170541 }, // OSM node/6308151284
        "multiprest immigration": { lat: 3.8681966, lon: 11.5275587 }, // OSM node/7174590807
        "médecins sans frontières cameroun": { lat: 3.8985646, lon: 11.5106804 }, // OSM node/13883962243
        "médécins sans frontières": { lat: 3.8964089, lon: 11.5078875 }, // OSM node/12558723695
        "méga plus": { lat: 3.8718546, lon: 11.5341171 }, // OSM node/7174557759
        "métalux": { lat: 3.8869923, lon: 11.5362225 }, // OSM node/7174549270
        "n.f.e multiservices": { lat: 3.8712244, lon: 11.5345317 }, // OSM node/7174557750
        "nextel": { lat: 3.8746767, lon: 11.5403132 }, // OSM node/7232444169
        "nextel shop": { lat: 3.8511439, lon: 11.4876326 }, // OSM way/192846177
        "nexttel - direction": { lat: 3.8649181, lon: 11.5226655 }, // OSM node/3601297774
        "nigeria union secretariat center": { lat: 3.8816090, lon: 11.5154421 }, // OSM node/6425613897
        "notaire": { lat: 3.8787443, lon: 11.5479226 }, // OSM node/7174581840
        "noupa ceramics sarl": { lat: 3.8641322, lon: 11.4957339 }, // OSM node/6772059225
        "nouveau droit de l'homme cameroun": { lat: 3.8886337, lon: 11.5186163 }, // OSM way/193962113
        "office": { lat: 3.8993243, lon: 11.5172957 }, // OSM node/7108802389
        "omaf": { lat: 3.8752248, lon: 11.5499283 }, // OSM node/7206104221
        "oméga travel agency": { lat: 3.9024914, lon: 11.5463003 }, // OSM node/7146355010
        "ong adur": { lat: 3.8909042, lon: 11.5478002 }, // OSM node/7206052341
        "ong mst coalition": { lat: 3.8496678, lon: 11.4865744 }, // OSM node/13301683022
        "ong pessaf programme eau potable et soin de santé sans frontière": { lat: 3.8806682, lon: 11.5389539 }, // OSM node/7206074360
        "openstreetmap cameroun (site 1)": { lat: 3.8455898, lon: 11.4929620 }, // OSM node/3460341918
        "openstreetmap cameroun (site 2)": { lat: 3.8635838, lon: 11.4994181 }, // OSM node/5896013290
        "orange (site 1)": { lat: 3.8725336, lon: 11.4546312 }, // OSM node/7169015485
        "orange (site 2)": { lat: 3.8803468, lon: 11.5503704 }, // OSM node/7174581838
        "orange (site 3)": { lat: 3.7143359, lon: 11.5475947 }, // OSM node/11413308791
        "organisation africaine de la propriété intellectuelle": { lat: 3.8802416, lon: 11.5171520 }, // OSM node/6311081057
        "organisation des nations unies": { lat: 3.9017788, lon: 11.5139707 }, // OSM way/442043861
        "organisation des nations unies pour le développement industriel": { lat: 3.8589332, lon: 11.5157787 }, // OSM node/6305997748
        "organisation international de l'alimentation": { lat: 3.8933218, lon: 11.5138378 }, // OSM node/8676721940
        "organisation international des migrations": { lat: 3.8965152, lon: 11.5183201 }, // OSM node/8676721939
        "organisation internationale du travail": { lat: 3.8903046, lon: 11.5209369 }, // OSM way/193962278
        "organisation mondiale de la santé": { lat: 3.8867470, lon: 11.5172955 }, // OSM node/6311082086
        "pcfc": { lat: 3.8868982, lon: 11.5127800 }, // OSM node/6346895197
        "pevrecam": { lat: 3.8487578, lon: 11.5133471 }, // OSM node/3621434805
        "pgs corpo sarl": { lat: 3.7964534, lon: 11.5216793 }, // OSM node/5982526587
        "pgs corpo sarl ydé": { lat: 3.7974570, lon: 11.5219579 }, // OSM node/5519515421
        "plan international cameroon": { lat: 3.8864125, lon: 11.5085877 }, // OSM node/6316023177
        "point orange": { lat: 3.8478070, lon: 11.4868143 }, // OSM way/192874762
        "ppdmvcc": { lat: 3.8588873, lon: 11.4511243 }, // OSM node/7165568702
        "première urgence internationale": { lat: 3.8992010, lon: 11.5172380 }, // OSM node/5239170421
        "press no & sw": { lat: 3.8879094, lon: 11.5132662 }, // OSM node/4604829972
        "pridegames": { lat: 3.8826065, lon: 11.4679804 }, // OSM node/7156521509
        "programme alimentaire mondial": { lat: 3.8745509, lon: 11.5152557 }, // OSM node/6308151504
        "programme alimentaire mondiale": { lat: 3.8768851, lon: 11.5159095 }, // OSM node/6316023385
        "programme des nation unis pour le développement": { lat: 3.8855878, lon: 11.5069020 }, // OSM node/6337704390
        "projet de développement de l'élevage prodel": { lat: 3.8815799, lon: 11.5403929 }, // OSM node/7174612372
        "publicom": { lat: 3.8733720, lon: 11.5362062 }, // OSM node/7174557758
        "queen's service": { lat: 3.8787430, lon: 11.5500192 }, // OSM node/7146388514
        "radio bonne nouvelle": { lat: 3.9472046, lon: 11.5860153 }, // OSM node/4204939593
        "rainbow": { lat: 3.8758436, lon: 11.5457408 }, // OSM node/7206087878
        "rainbow environment consult": { lat: 3.8817965, lon: 11.5050026 }, // OSM node/4032536516
        "rdpc": { lat: 3.8570880, lon: 11.5203479 }, // OSM node/6306072756
        "reducing emission from deforestation and forest degradation": { lat: 3.8942231, lon: 11.5025805 }, // OSM way/192687104
        "representation de la cemac au cameroun": { lat: 3.8944209, lon: 11.5052103 }, // OSM way/192690301
        "river niger forage sarl": { lat: 3.8812575, lon: 11.5348610 }, // OSM node/7174611590
        "réseau africain de forets modèles": { lat: 3.9055039, lon: 11.5129556 }, // OSM way/192022334
        "réseau camerounais des organisations des droits de l'homme( recodh)": { lat: 3.8800057, lon: 11.5081517 }, // OSM node/11416714369
        "réseau des institutions de formation forestière et environnementale d’afrique centrale": { lat: 3.8788580, lon: 11.5190819 }, // OSM node/6315935655
        "réseau profam": { lat: 3.8758920, lon: 11.5434205 }, // OSM node/7206105273
        "résilience sarl": { lat: 3.8558073, lon: 11.5049890 }, // OSM node/13800714184
        "résistance construction sarl": { lat: 3.8766312, lon: 11.5321824 }, // OSM node/12328669821
        "safeblood for africa foundation": { lat: 3.8943411, lon: 11.5142105 }, // OSM way/192687816
        "saild": { lat: 3.8714547, lon: 11.5234016 }, // OSM node/6310583597
        "satguru": { lat: 3.8943102, lon: 11.5078944 }, // OSM node/6339642224
        "schoolwanted": { lat: 3.8458028, lon: 11.5182348 }, // OSM node/6544190685
        "scimpose": { lat: 3.8747553, lon: 11.5287518 }, // OSM node/7174611530
        "seigneurie": { lat: 3.8777022, lon: 11.5329975 }, // OSM node/7174540806
        "senima company": { lat: 3.8309322, lon: 11.4785030 }, // OSM node/12278951531
        "service exchange": { lat: 3.8703739, lon: 11.4453905 }, // OSM node/7156539006
        "sesame standard service": { lat: 3.8635973, lon: 11.4946218 }, // OSM node/6772012290
        "shalom voyage": { lat: 3.8692201, lon: 11.5337281 }, // OSM node/7146385473
        "shivam travel vente des billets d'avion": { lat: 3.8925941, lon: 11.5113410 }, // OSM node/6339618935
        "sightsavers": { lat: 3.8875833, lon: 11.5039462 }, // OSM node/6316081664
        "sky high": { lat: 3.8943135, lon: 11.5142526 }, // OSM node/6339606660
        "smalto peinture bâtiments": { lat: 3.8782276, lon: 11.5332865 }, // OSM node/7174540807
        "smeg-cmr": { lat: 3.8641979, lon: 11.4981400 }, // OSM node/7889452870
        "societe nationale d'investissement du cameroun": { lat: 3.8617682, lon: 11.5218002 }, // OSM node/5225789523
        "societe tkf technology sarl import export": { lat: 3.8704424, lon: 11.5291804 }, // OSM node/7174590808
        "société adji holding ander co": { lat: 3.8850255, lon: 11.5357511 }, // OSM node/7174549274
        "société africaine de contrôle et de protection": { lat: 3.8982372, lon: 11.5421496 }, // OSM node/7168860540
        "société camerounaise d'equipement": { lat: 3.8711299, lon: 11.5171436 }, // OSM node/11466409796
        "société camerounaise des tôles et accessoire sarl": { lat: 3.8849888, lon: 11.5357282 }, // OSM node/7174549275
        "société civil immobilier": { lat: 3.8728724, lon: 11.4557712 }, // OSM node/7156552064
        "société civile immobilière case": { lat: 3.8771852, lon: 11.4221593 }, // OSM node/7156520836
        "société de développement de l'électricité": { lat: 3.8716955, lon: 11.5175262 }, // OSM node/6308327803
        "société des professionels du développement": { lat: 3.9023149, lon: 11.5484893 }, // OSM node/7174558970
        "société générale des peintures et de préconisations": { lat: 3.8794213, lon: 11.5337874 }, // OSM node/7174607513
        "socmac sarl": { lat: 3.8783600, lon: 11.5329617 }, // OSM node/7174540808
        "socoder": { lat: 3.7879192, lon: 11.4485516 }, // OSM way/354338199
        "socopramac": { lat: 3.8695676, lon: 11.5280089 }, // OSM node/7174590810
        "sodepa ( société de développement et d'exploitation des productions animales )": { lat: 3.8825015, lon: 11.5367520 }, // OSM node/7174611594
        "sodiserv": { lat: 3.8816052, lon: 11.4923573 }, // OSM way/410453041
        "soferco sarl": { lat: 3.8747886, lon: 11.5420902 }, // OSM node/7174591023
        "sogea satom": { lat: 3.8925945, lon: 11.5169201 }, // OSM node/6129619485
        "sogefi": { lat: 3.8635765, lon: 11.4993976 }, // OSM node/2556790566
        "solidarités international cameroun": { lat: 3.8942044, lon: 11.5210006 }, // OSM node/13883946704
        "solomon tandeng muna fundation": { lat: 3.8700449, lon: 11.5167468 }, // OSM node/4338282521
        "soltec sarl": { lat: 3.8738604, lon: 11.5388200 }, // OSM node/7174557766
        "sopecam": { lat: 3.8715363, lon: 11.5187305 }, // OSM node/7069660871
        "sos médecins cameroun": { lat: 3.8682594, lon: 11.5275558 }, // OSM node/7174590806
        "sos village d'enfants cameroun": { lat: 3.9001019, lon: 11.5171391 }, // OSM way/218244578
        "sotacodim": { lat: 3.8827754, lon: 11.5344057 }, // OSM node/7174611591
        "standard chartered": { lat: 3.8715604, lon: 11.5177810 }, // OSM node/7069590266
        "ste deelite yde": { lat: 3.8654568, lon: 11.5192207 }, // OSM node/6712406686
        "super goal": { lat: 3.8745716, lon: 11.4507045 }, // OSM node/7156560994
        "sécurité incendie": { lat: 3.8686049, lon: 11.5338883 }, // OSM node/7174607761
        "telecentre communautaire polyvalent": { lat: 3.7870764, lon: 11.4033998 }, // OSM way/211463277
        "telephonique": { lat: 3.8728870, lon: 11.4384064 }, // OSM node/7169020127
        "ten hitect et dising": { lat: 3.8835083, lon: 11.5514303 }, // OSM node/7232484315
        "the african taste you'll remember": { lat: 3.8569411, lon: 11.4929830 }, // OSM node/6771947059
        "the tenure facility (cameroon)": { lat: 3.8816868, lon: 11.5050938 }, // OSM node/4032536517
        "toit du monde": { lat: 3.8995563, lon: 11.5545587 }, // OSM node/7206070574
        "total - direction régionale": { lat: 3.8392057, lon: 11.5139127 }, // OSM way/410045068
        "toumbi safety": { lat: 3.8695221, lon: 11.5311678 }, // OSM node/7174607763
        "transparency international cameroon": { lat: 3.8879446, lon: 11.5031999 }, // OSM node/6316081663
        "trevo(bio life)": { lat: 3.8620406, lon: 11.5240523 }, // OSM node/7174590824
        "tsimi business center": { lat: 3.8727176, lon: 11.4617974 }, // OSM node/7156055094
        "un women": { lat: 3.8934815, lon: 11.5067246 }, // OSM way/193961816
        "union internationale pour la concervation de la nature ( programme d'afrique centrale et occidentale)": { lat: 3.9002443, lon: 11.5117675 }, // OSM way/192688285
        "united nations": { lat: 3.8583529, lon: 11.5166822 }, // OSM node/442530531
        "unités de valeur chez white donald": { lat: 3.9661464, lon: 11.5936477 }, // OSM node/2997572595
        "univers sarl": { lat: 3.8796833, lon: 11.4653985 }, // OSM node/7156531633
        "vero lubrifiants": { lat: 3.8732212, lon: 11.5394860 }, // OSM node/7174557756
        "visas canada": { lat: 3.8765441, lon: 11.5317075 }, // OSM node/7174540812
        "vision finance": { lat: 3.7953826, lon: 11.5226655 }, // OSM node/13189506743
        "wagon de soutien social communautaire africain": { lat: 3.8985934, lon: 11.4972275 }, // OSM node/5951568086
        "waheguru": { lat: 3.8935856, lon: 11.5130952 }, // OSM node/6339607476
        "waheguru travels": { lat: 3.8932177, lon: 11.5092972 }, // OSM node/6339638473
        "wiicom": { lat: 3.8609191, lon: 11.5850326 }, // OSM node/8404639018
        "wildlife conservation society": { lat: 3.8944436, lon: 11.5089445 }, // OSM node/6337731204
        "willis tower waston": { lat: 3.8717731, lon: 11.5174994 }, // OSM node/7069731504
        "world agroferestery center": { lat: 3.8942688, lon: 11.5071772 }, // OSM way/192697092
        "world bank group (wbg)": { lat: 3.8877908, lon: 11.5067832 }, // OSM way/293670837
        "world health organisation": { lat: 3.8862680, lon: 11.5173599 }, // OSM node/6311082087
        "world ressources institute": { lat: 3.8833204, lon: 11.5131381 }, // OSM node/6310781578
        "world tour agence sarl": { lat: 3.8858091, lon: 11.5358169 }, // OSM node/7146385630
        "world travel business and tourism agencye": { lat: 3.8598457, lon: 11.5216119 }, // OSM node/7146394092
        "world wide fund": { lat: 3.8875110, lon: 11.5078528 }, // OSM node/6316081668
        "wwf": { lat: 3.8876408, lon: 11.5097532 }, // OSM node/6316023157
        "yoome mobile": { lat: 3.9005021, lon: 11.5472136 }, // OSM node/7232470857
        "zoological society of london": { lat: 3.8915147, lon: 11.5212023 }, // OSM way/193964896
        "zoological society of london cameroun (zsl)": { lat: 3.8995634, lon: 11.5154230 }, // OSM node/8683925117
        "émergence services": { lat: 3.8896298, lon: 11.4661237 }, // OSM node/7156558185
        "étude maître pfouma mana leopoldine": { lat: 3.8787468, lon: 11.5488792 }, // OSM node/7174581842
        // --- SERVICES PUBLICS ET UTILITÉS (21 lieux) ---
        "poste de messa": { lat: 3.8728864, lon: 11.5031911 }, // OSM node/5777057848
        "poste centrale": { lat: 3.8606765, lon: 11.5205440 }, // OSM way/192838410
        "bureau des postes de biyem-assi": { lat: 3.8362272, lon: 11.4867605 }, // OSM way/192856236
        "bureau de poste (soa)": { lat: 3.7900516, lon: 11.3990602 }, // OSM way/516176435
        "ancienne mairie de yaoundé 4": { lat: 3.8521092, lon: 11.5355485 }, // OSM way/192850146
        "hôtel de ville": { lat: 3.8750453, lon: 11.5164506 }, // OSM node/6308151505
        "mairie de yaoundé 1 (site 1)": { lat: 3.8768934, lon: 11.5207432 }, // OSM way/192809989
        "mairie de yaoundé 1 (site 2)": { lat: 3.9036694, lon: 11.5236373 }, // OSM way/1450200008
        "mairie de yaoundé 2": { lat: 3.8916026, lon: 11.4981480 }, // OSM way/374585334
        "mairie de yaoundé 3": { lat: 3.8348894, lon: 11.5088333 }, // OSM way/193526587
        "mairie de yaoundé 4": { lat: 3.8418085, lon: 11.5409601 }, // OSM way/193508210
        "mairie de yaoundé 5": { lat: 3.8711308, lon: 11.5331094 }, // OSM way/192824271
        "mairie de yaoundé 6": { lat: 3.8381678, lon: 11.4863225 }, // OSM way/192858369
        "mairie de yaoundé 7": { lat: 3.8727922, lon: 11.4628583 }, // OSM way/192797866
        "mairie d’etoug-ebe": { lat: 3.8552831, lon: 11.4824181 }, // OSM node/14080954619
        "mairie national": { lat: 3.8690422, lon: 11.5014378 }, // OSM way/192821236
        "mairie yaoundé 6": { lat: 3.8408831, lon: 11.4870903 }, // OSM way/349862976
        "sous préfecture de yaoundé 4": { lat: 3.8522043, lon: 11.5363599 }, // OSM way/192854794
        "sous-préfecture de yaoundé 6 (site 1)": { lat: 3.8366454, lon: 11.4842591 }, // OSM way/192857178
        "sous-préfecture de yaoundé 6 (site 2)": { lat: 3.8410209, lon: 11.4876308 }, // OSM way/250520257
        "sous-préfecture yaoundé 1": { lat: 3.8807768, lon: 11.5159759 }, // OSM node/6310782594
        // --- EAU ET ASSAINISSEMENT (14 lieux) ---
        "centre de maintenance du lac": { lat: 3.8588193, lon: 11.4955033 }, // OSM node/1986989790
        "chateau d'eau": { lat: 3.7856652, lon: 11.4001406 }, // OSM way/516136196
        "chateau d'eau etoi-meki": { lat: 3.8816933, lon: 11.5226633 }, // OSM node/6315935432
        "chateau d’eau mbankolo": { lat: 3.8978222, lon: 11.4908344 }, // OSM node/11458274000
        "château d'eau (site 1)": { lat: 3.8448211, lon: 11.5482502 }, // OSM way/219205532
        "château d'eau (site 2)": { lat: 3.7914122, lon: 11.4472634 }, // OSM way/519122357
        "château d'eau de mimboman": { lat: 3.8693765, lon: 11.5546851 }, // OSM way/198706241
        "forage eau potable": { lat: 3.8312146, lon: 11.5435693 }, // OSM way/193528550
        "ouvrage camwater": { lat: 3.8731988, lon: 11.4369989 }, // OSM node/7168967325
        "snec": { lat: 3.9740994, lon: 11.5989822 }, // OSM way/293073271
        "station de traitement des boues de vidange": { lat: 3.7897433, lon: 11.4702606 }, // OSM way/1365301612
        "station épuration de biyem-assi accacia": { lat: 3.8386259, lon: 11.4859414 }, // OSM way/422600880
        "sw": { lat: 3.9125028, lon: 11.5616566 }, // OSM node/7165763663
        "usine de production d'eau potable": { lat: 3.8750140, lon: 11.4359391 }, // OSM way/295931087
        // --- ÉLECTRICITÉ ET ÉNERGIE (2 lieux) ---
        "poste électrique aes sonel": { lat: 3.7842457, lon: 11.4916775 }, // OSM way/193588031
        "société sonel électricité": { lat: 3.9744004, lon: 11.5929143 }, // OSM way/295978673
        // --- ZONES INDUSTRIELLES, USINES ET ATELIERS (20 lieux) ---
        "abattoir": { lat: 3.9212029, lon: 11.5321276 }, // OSM way/585777080
        "bolloré blue sollutions": { lat: 3.8586232, lon: 11.4965157 }, // OSM way/320511095
        "cimencam": { lat: 3.7723036, lon: 11.4455842 }, // OSM way/1244886785
        "cpac/cemac": { lat: 3.8874348, lon: 11.5220733 }, // OSM way/193961644
        "crelicam sarl": { lat: 3.7745007, lon: 11.5335315 }, // OSM way/410012089
        "dépôt supermont": { lat: 3.8034960, lon: 11.5086090 }, // OSM way/223059757
        "ets chinois decor": { lat: 3.8761342, lon: 11.4235480 }, // OSM node/7172196641
        "ets clément": { lat: 3.8819213, lon: 11.5695071 }, // OSM node/7174968022
        "ets jc & fils": { lat: 3.8468194, lon: 11.4497830 }, // OSM node/7172163360
        "isnov sarl": { lat: 3.8858899, lon: 11.5455524 }, // OSM node/7174952369
        "memorie marbre (staff & couverture de tombe )": { lat: 3.9063254, lon: 11.5430238 }, // OSM node/7174691572
        "poste de transformation électrique de nyom 2": { lat: 3.9867887, lon: 11.5118576 }, // OSM way/1153494912
        "pro.bois sarl": { lat: 3.9453302, lon: 11.5853127 }, // OSM way/410590307
        "s.c.d.p.": { lat: 3.8322419, lon: 11.5139309 }, // OSM way/221739946
        "silicon technology system": { lat: 3.8860422, lon: 11.5356221 }, // OSM way/192776189
        "sitracel": { lat: 3.8258100, lon: 11.5032009 }, // OSM way/513944418
        "société de transport et equipements collectifs de yaoundé": { lat: 3.8904346, lon: 11.5216774 }, // OSM way/496123653
        "société industrielle de mbang": { lat: 3.7922164, lon: 11.4860986 }, // OSM way/220866051
        "sofavin cameroun": { lat: 3.8160131, lon: 11.5102927 }, // OSM way/193559815
        "structure d'archive": { lat: 3.9273112, lon: 11.5775891 }, // OSM way/293730598
        // --- RIVIÈRES ET PLANS D’EAU MAJEURS (9 lieux) ---
        "abiergué (site 1)": { lat: 3.8716801, lon: 11.4757828 }, // OSM way/221924735
        "barrage de la méfou": { lat: 3.8861579, lon: 11.4226406 }, // OSM relation/11547205
        "djoungolo (site 1)": { lat: 3.8721046, lon: 11.5202616 }, // OSM way/199063155
        "ekozoa (site 1)": { lat: 3.8877468, lon: 11.5055307 }, // OSM way/711099681
        "lac municipal": { lat: 3.8651097, lon: 11.5105201 }, // OSM way/1054466544
        "mfoundi (site 1)": { lat: 3.8867494, lon: 11.5255562 }, // OSM way/188072777
        "mingoa (site 1)": { lat: 3.8653807, lon: 11.5102038 }, // OSM way/205398894
        "méfou (site 1)": { lat: 3.7453709, lon: 11.5279576 }, // OSM way/32124114
        "rivière medja'a ii": { lat: 3.9897595, lon: 11.5921163 }, // OSM way/296065939
        // --- RESTAURANTS ET RESTAURATION (22 lieux) ---
        "bambou lodge": { lat: 3.8766235, lon: 11.5181964 }, // OSM node/1808635162
        "café de yaounde": { lat: 3.8728445, lon: 11.5188486 }, // OSM node/1014060413
        "l'orient rouge": { lat: 3.8946881, lon: 11.5073003 }, // OSM node/6339561371
        "la marmite du boulevard": { lat: 3.8645639, lon: 11.5162953 }, // OSM node/1993254174
        "la pizzeria": { lat: 3.9044235, lon: 11.5022672 }, // OSM way/188690997
        "la salsa": { lat: 3.8933408, lon: 11.5076939 }, // OSM node/6339483268
        "la terrasse": { lat: 3.8694529, lon: 11.5200475 }, // OSM node/6310433848
        "le biniou": { lat: 3.8896423, lon: 11.5156301 }, // OSM way/193961325
        "le bois d'ébène": { lat: 3.8696550, lon: 11.5237918 }, // OSM node/6310583396
        "le carino": { lat: 3.8758608, lon: 11.5133174 }, // OSM node/11403819595
        "le colisée (site 2)": { lat: 3.8939689, lon: 11.5149345 }, // OSM way/192686834
        "le safoutier": { lat: 3.8641972, lon: 11.5160613 }, // OSM node/1116281761
        "le wenge": { lat: 3.8907972, lon: 11.5172473 }, // OSM node/6337914761
        "maison blanche": { lat: 3.8658761, lon: 11.5273556 }, // OSM node/2368816743
        "one spirit": { lat: 3.8631093, lon: 11.5016172 }, // OSM node/2017537694
        "restaurant mahima": { lat: 3.8781004, lon: 11.5254083 }, // OSM way/192816089
        "seven hills": { lat: 3.8709584, lon: 11.5235817 }, // OSM way/192826288
        "smiley": { lat: 3.8705854, lon: 11.5162440 }, // OSM node/2033654670
        "st eloi": { lat: 3.8630923, lon: 11.5015002 }, // OSM node/2017537696
        "tchopetyamo (site 1)": { lat: 3.8486857, lon: 11.5214495 }, // OSM node/2056858437
        "tchopetyamo (site 2)": { lat: 3.8874214, lon: 11.5026245 }, // OSM node/6316081661
        "the famous": { lat: 3.8926990, lon: 11.5181771 }, // OSM way/729246320
        // --- HÔTELS ET HÉBERGEMENT (63 lieux) ---
        "bouns hotel": { lat: 3.8673193, lon: 11.5175663 }, // OSM node/6538568085
        "capitol": { lat: 3.8672474, lon: 11.5200843 }, // OSM node/1993239381
        "dakotel palace": { lat: 3.8834997, lon: 11.4922905 }, // OSM node/6042813031
        "djeuga palace": { lat: 3.8713623, lon: 11.5156674 }, // OSM node/6308029350
        "felidac hotel": { lat: 3.8790045, lon: 11.5406683 }, // OSM node/7192969414
        "florencia hotel": { lat: 3.8804597, lon: 11.5068591 }, // OSM node/6316081615
        "gamo hôtel": { lat: 3.8845366, lon: 11.5018916 }, // OSM node/6316081619
        "girafe hôtel": { lat: 3.8741241, lon: 11.5257767 }, // OSM node/6310626530
        "graces hotel": { lat: 3.9001223, lon: 11.5469075 }, // OSM node/7181643352
        "hilton yaoundé": { lat: 3.8645784, lon: 11.5156674 }, // OSM node/6310721514
        "hotel blanco": { lat: 3.9085993, lon: 11.5409057 }, // OSM node/7193030669
        "hotel le bon séjour": { lat: 3.8832548, lon: 11.5131247 }, // OSM node/6337796757
        "hotel le printania": { lat: 3.8565527, lon: 11.4910273 }, // OSM node/5777138818
        "hotel maurinah prestige": { lat: 3.8544623, lon: 11.5036136 }, // OSM node/2296069665
        "hotel miradir sarl": { lat: 3.8620520, lon: 11.5248005 }, // OSM node/7193079368
        "hotel misa": { lat: 3.9088177, lon: 11.5638531 }, // OSM node/7193052519
        "hotel planete": { lat: 3.8683296, lon: 11.5317453 }, // OSM node/2315963522
        "hotêl intel international": { lat: 3.9010702, lon: 11.5452167 }, // OSM node/7181643351
        "hôtel azur": { lat: 3.8975568, lon: 11.5076309 }, // OSM node/6337789128
        "hôtel clamantis": { lat: 3.8849849, lon: 11.5193407 }, // OSM node/6311081079
        "hôtel de la gare": { lat: 3.8679771, lon: 11.5265022 }, // OSM node/6310651172
        "hôtel des députés": { lat: 3.8654454, lon: 11.5122182 }, // OSM node/6306003428
        "hôtel du plateau": { lat: 3.8789897, lon: 11.5489583 }, // OSM node/5399362527
        "hôtel grand moulin": { lat: 3.8752922, lon: 11.5247628 }, // OSM node/6310626510
        "hôtel indépendance": { lat: 3.8748693, lon: 11.5182035 }, // OSM node/6308170737
        "hôtel jardin d'eden": { lat: 3.8991485, lon: 11.5459992 }, // OSM node/7181655129
        "hôtel jouvence 2000": { lat: 3.8758337, lon: 11.5308395 }, // OSM node/7193085259
        "hôtel la couronne": { lat: 3.8844101, lon: 11.5140025 }, // OSM node/6337800124
        "hôtel la fleur": { lat: 3.8723612, lon: 11.4807015 }, // OSM node/7162138641
        "hôtel la renardière": { lat: 3.8877462, lon: 11.5466208 }, // OSM node/7192992511
        "hôtel laginaque": { lat: 3.8936251, lon: 11.5119331 }, // OSM node/6337774069
        "hôtel le diplomate": { lat: 3.8958167, lon: 11.5068906 }, // OSM node/6337780957
        "hôtel le paradis": { lat: 3.8984890, lon: 11.5442302 }, // OSM node/7181642953
        "hôtel les princes": { lat: 3.8813254, lon: 11.5024281 }, // OSM node/6316081616
        "hôtel mansel": { lat: 3.8824618, lon: 11.5343208 }, // OSM node/7181651729
        "hôtel merina": { lat: 3.8645784, lon: 11.5190980 }, // OSM node/6308327459
        "hôtel positif": { lat: 3.8667809, lon: 11.4961892 }, // OSM node/6771703645
        "hôtel relais": { lat: 3.8819315, lon: 11.5028545 }, // OSM node/6316081617
        "hôtel royal": { lat: 3.8678233, lon: 11.5190155 }, // OSM node/3614970069
        "hôtel sinahi": { lat: 3.8631614, lon: 11.5004774 }, // OSM node/5776915769
        "hôtel yahoot": { lat: 3.8801466, lon: 11.5182464 }, // OSM node/6315935664
        "ideal hotel": { lat: 3.8850695, lon: 11.5191034 }, // OSM node/6067029950
        "jeunesse hôtel": { lat: 3.8746487, lon: 11.5436512 }, // OSM node/7181721038
        "jully hotel": { lat: 3.8700363, lon: 11.5204860 }, // OSM node/6308327479
        "la falaise": { lat: 3.8705916, lon: 11.5154153 }, // OSM node/6308029352
        "le best hotel": { lat: 3.8673962, lon: 11.5308102 }, // OSM node/4891747021
        "le lion d'or / le limouzi": { lat: 3.8686527, lon: 11.5277352 }, // OSM node/4579391792
        "le papyrus": { lat: 3.8771933, lon: 11.5439995 }, // OSM node/7181722385
        "le phenix": { lat: 3.8869190, lon: 11.5487672 }, // OSM node/2032605116
        "luxxor hôtel": { lat: 3.8769515, lon: 11.5435327 }, // OSM node/7181722388
        "matonsi hôtel": { lat: 3.8772149, lon: 11.5478258 }, // OSM node/7181721374
        "meumi palace": { lat: 3.8922640, lon: 11.5130446 }, // OSM node/6337753924
        "michou hôtel": { lat: 3.8955157, lon: 11.5441337 }, // OSM node/7193000727
        "mo'o sa'a palace": { lat: 3.8718554, lon: 11.4740181 }, // OSM node/7162130138
        "ndiadji hôtel": { lat: 3.8793745, lon: 11.5347334 }, // OSM node/7181671369
        "olympic hotel": { lat: 3.8765252, lon: 11.5452562 }, // OSM node/7181699571
        "république hôtel": { lat: 3.8710118, lon: 11.5338575 }, // OSM node/7145883354
        "segmad hôtel": { lat: 3.9093949, lon: 11.5399059 }, // OSM node/7193048413
        "taf sport": { lat: 3.8898648, lon: 11.5354926 }, // OSM node/7192964946
        "tango hôtel": { lat: 3.8728476, lon: 11.5249640 }, // OSM node/6310597692
        "tou'ngou hotel": { lat: 3.8827963, lon: 11.5231957 }, // OSM node/2276771598
        "travel lodges": { lat: 3.8748374, lon: 11.5429289 }, // OSM node/7181721039
        "washington hôtel": { lat: 3.8717202, lon: 11.5342785 }, // OSM node/7181762636
        // --- CINÉMAS, CULTURE ET BIBLIOTHÈQUES (34 lieux) ---
        "\\\"complexe culturel \\\"\\\"le passe simple\\\"\\\" chez amerigo\\\"": { lat: 3.8551096, lon: 11.5204855 }, // OSM node/3616904898
        "abbia cinema": { lat: 3.8681265, lon: 11.5171592 }, // OSM node/2247759624
        "amphi 500": { lat: 3.8691296, lon: 11.4961963 }, // OSM node/10218106918
        "atelier 4": { lat: 3.8856403, lon: 11.5085614 }, // OSM way/192782597
        "bibliotheque de ville sud": { lat: 3.8694585, lon: 11.5035563 }, // OSM node/2033625328
        "bibliothèque centrale": { lat: 3.8571749, lon: 11.5016703 }, // OSM node/7544978688
        "centre culturel camerounai": { lat: 3.8808367, lon: 11.5148085 }, // OSM way/192787087
        "centre culturel chrétien": { lat: 3.8963913, lon: 11.5455257 }, // OSM way/192692342
        "centre culturel italien": { lat: 3.8866598, lon: 11.5099404 }, // OSM way/193962355
        "centre national de documentation et d'information sur l'environnement cameroun": { lat: 3.8572543, lon: 11.5222826 }, // OSM way/394112604
        "cercle mbansoa": { lat: 3.9137929, lon: 11.5253229 }, // OSM way/192007759
        "commission nationale pour la promotion du bilinguisme et du multiculturalisme": { lat: 3.8610361, lon: 11.5218014 }, // OSM node/7162135797
        "complexe islamique du repentir": { lat: 3.8744576, lon: 11.5498505 }, // OSM node/7162149619
        "djamtâri": { lat: 3.8603888, lon: 11.4629199 }, // OSM way/192826101
        "espace lumière": { lat: 3.8527688, lon: 11.5028843 }, // OSM node/3601971215
        "ets atemec": { lat: 3.8519417, lon: 11.4934789 }, // OSM node/6771633836
        "fiia": { lat: 3.8413291, lon: 11.4955762 }, // OSM way/193503908
        "foyer communautaire babouin tout de yaoundé": { lat: 3.8840518, lon: 11.5429608 }, // OSM way/192781450
        "foyer culturel": { lat: 3.8618449, lon: 11.5446343 }, // OSM way/192838353
        "foyer général baloum de yaounde": { lat: 3.8865150, lon: 11.5467890 }, // OSM way/803712752
        "galerie art negro": { lat: 3.8914348, lon: 11.5171949 }, // OSM way/193961062
        "geecca": { lat: 3.8747054, lon: 11.5341979 }, // OSM way/192817520
        "grande bibliothèque": { lat: 3.8705930, lon: 11.4958405 }, // OSM node/5777138600
        "holyland boooks & stationery": { lat: 3.8535648, lon: 11.4889352 }, // OSM node/6771647226
        "jay bilingual bookshop": { lat: 3.8523606, lon: 11.4932133 }, // OSM node/6771665004
        "maison don bosco": { lat: 3.8609078, lon: 11.5226974 }, // OSM node/7162135798
        "majestic yaoundé i university": { lat: 3.8592110, lon: 11.4966074 }, // OSM way/881969107
        "ministère de la recherche scientifique": { lat: 3.8606723, lon: 11.5016383 }, // OSM node/11752542330
        "médiathèque de l’institut français du cameroun": { lat: 3.8677903, lon: 11.5115752 }, // OSM way/192821227
        "n'dah gouoah sih": { lat: 3.9529047, lon: 11.5110077 }, // OSM node/9049265079
        "peace of for sacramental bookshop": { lat: 3.8514078, lon: 11.4934856 }, // OSM node/6771670687
        "salle de fêtes ndougsa palace": { lat: 3.8730175, lon: 11.4587791 }, // OSM way/756586691
        "salle des fêtes de ngousso la citadelle": { lat: 3.8983117, lon: 11.5499900 }, // OSM node/7162138636
        "tarl computertard group": { lat: 3.8638539, lon: 11.4950439 }, // OSM node/6771649721
        // --- LIEUX DE CULTE (123 lieux) ---
        "basillique marie-reine des apôtres": { lat: 3.8423114, lon: 11.5077299 }, // OSM way/188128528
        "cathédrale catolique sainte-rita": { lat: 3.9620851, lon: 11.5245430 }, // OSM way/219557163
        "cathédrale notre-dame des victoires": { lat: 3.8632463, lon: 11.5210546 }, // OSM way/188702599
        "cbc cathedrale de la foi": { lat: 3.8859078, lon: 11.5352714 }, // OSM node/2805025333
        "eec paroisse de nkolmbong": { lat: 3.9245483, lon: 11.5470525 }, // OSM node/5810641253
        "eglise baptiste cbc": { lat: 3.8751148, lon: 11.4604359 }, // OSM node/7156073986
        "eglise méthodique unie paroisse john wesley": { lat: 3.8707650, lon: 11.5285575 }, // OSM way/192821629
        "eglise presbytèrienne camerounaise orthodoxe": { lat: 3.8609260, lon: 11.5247084 }, // OSM way/192847856
        "eglise presbytérienne": { lat: 3.9457691, lon: 11.5764787 }, // OSM node/13287471484
        "eglise presbytérienne camerounnaise": { lat: 3.8843409, lon: 11.4617703 }, // OSM way/192736846
        "eglise presbytérienne du cameroun (site 1)": { lat: 3.8842085, lon: 11.4699886 }, // OSM way/192775227
        "eglise presbytérienne du cameroun (site 2)": { lat: 3.8704282, lon: 11.4503812 }, // OSM way/192828295
        "eglise presbytérienne du cameroun paroisse d'oyom-abang centre": { lat: 3.8742503, lon: 11.4753539 }, // OSM way/219466488
        "eglise protestante du cameroun paroisse bethelhem": { lat: 3.8369512, lon: 11.4903905 }, // OSM way/192861111
        "eglise évangélique du cameroun": { lat: 3.8743533, lon: 11.4628622 }, // OSM node/7156073987
        "epc paroisse belle lumière": { lat: 3.8843958, lon: 11.4698807 }, // OSM node/7156345563
        "epc paroisse de yondo": { lat: 3.8764678, lon: 11.4669877 }, // OSM node/7156067270
        "grande mosquée": { lat: 3.8878163, lon: 11.4987321 }, // OSM relation/2890977
        "grande mosquée central": { lat: 3.8789223, lon: 11.5066324 }, // OSM node/6316081612
        "grande mosquée d'odza": { lat: 3.7905468, lon: 11.5334177 }, // OSM way/222110585
        "mosquée centrale d´olembé ii (site 1)": { lat: 3.9576407, lon: 11.5335591 }, // OSM node/2332209190
        "mosquée centrale d´olembé ii (site 2)": { lat: 3.9571981, lon: 11.5346980 }, // OSM way/191638707
        "paroisse": { lat: 3.8632462, lon: 11.5449230 }, // OSM way/204245070
        "paroisse adna": { lat: 3.8759759, lon: 11.5221423 }, // OSM node/6315935401
        "paroisse albert théoodore nyemb": { lat: 3.8546689, lon: 11.5061830 }, // OSM way/222102623
        "paroisse bethesda": { lat: 3.8857516, lon: 11.4611826 }, // OSM node/7156026741
        "paroisse catholique (site 1)": { lat: 3.8766128, lon: 11.5104666 }, // OSM node/6316081611
        "paroisse catholique (site 2)": { lat: 3.8622760, lon: 11.5549785 }, // OSM way/219330365
        "paroisse catholique saint-marc": { lat: 3.8365995, lon: 11.5607678 }, // OSM way/219330366
        "paroisse charles lwanga de nkolndongo": { lat: 3.8589691, lon: 11.5322566 }, // OSM way/219330367
        "paroisse christ roi de tsinga": { lat: 3.8862909, lon: 11.5003303 }, // OSM way/192782509
        "paroisse de saint-marc": { lat: 3.8332548, lon: 11.4864533 }, // OSM way/217003062
        "paroisse de saint-pierre de kong": { lat: 3.8797237, lon: 11.5495554 }, // OSM way/219466490
        "paroisse de soa (site 1)": { lat: 3.9591861, lon: 11.5861122 }, // OSM node/13287471492
        "paroisse de soa (site 2)": { lat: 3.9239964, lon: 11.5801787 }, // OSM node/13287499817
        "paroisse de tsinga village": { lat: 3.9310785, lon: 11.5561636 }, // OSM way/219557185
        "paroisse fouda": { lat: 3.8749154, lon: 11.5298296 }, // OSM way/219466470
        "paroisse immaculée conception": { lat: 3.8815707, lon: 11.4517921 }, // OSM node/7156385419
        "paroisse ngona": { lat: 3.8820006, lon: 11.5838243 }, // OSM node/13287499847
        "paroisse notre dame de fatima": { lat: 3.9064672, lon: 11.5699300 }, // OSM way/221365572
        "paroisse notre dame de la charité d'abom": { lat: 3.8991983, lon: 11.5861493 }, // OSM node/13287499850
        "paroisse notre dame de la medaille": { lat: 3.8785298, lon: 11.4606004 }, // OSM node/7156065284
        "paroisse notre dame des sept douleurs": { lat: 3.8700311, lon: 11.4692981 }, // OSM node/7156064721
        "paroisse notre dames des douleurs de lada": { lat: 3.8357069, lon: 11.5872289 }, // OSM way/1162962312
        "paroisse sacré-coeur mokolo": { lat: 3.8756689, lon: 11.4953822 }, // OSM way/192810139
        "paroisse saint achille kiwanuka": { lat: 3.8326076, lon: 11.4690644 }, // OSM way/217004210
        "paroisse saint ange et archanges de ngona": { lat: 3.8904655, lon: 11.5898712 }, // OSM node/13287499845
        "paroisse saint joseph": { lat: 3.8664207, lon: 11.5297940 }, // OSM way/219330416
        "paroisse saint-esprit d'abobo": { lat: 3.8796612, lon: 11.4792027 }, // OSM way/219466483
        "paroisse saint-jean d'essos": { lat: 3.8732141, lon: 11.5371490 }, // OSM way/207516477
        "paroisse saint-laurent de fébé": { lat: 3.9124508, lon: 11.4813932 }, // OSM way/191998184
        "paroisse saint-luc": { lat: 3.8907656, lon: 11.4920114 }, // OSM way/219466484
        "paroisse saint-michel": { lat: 3.8885671, lon: 11.5312641 }, // OSM way/219466485
        "paroisse saint-pierre et paul mfoundi-ausi": { lat: 3.8929764, lon: 11.5241999 }, // OSM way/219466486
        "paroisse saint-raphael et saint-tobie": { lat: 3.8990456, lon: 11.4921535 }, // OSM way/219466487
        "paroisse sainte croix d'ovah ngul": { lat: 3.8769331, lon: 11.5975151 }, // OSM node/13287499834
        "paroisse sainte croix d'ovah-ngul": { lat: 3.8766486, lon: 11.5875504 }, // OSM node/13287499843
        "paroisse sainte marie claire vieille catholique": { lat: 3.8285351, lon: 11.5928845 }, // OSM node/6776869885
        "paroisse sainte-josephine bakhita d'ekoumdoum": { lat: 3.8230570, lon: 11.5372221 }, // OSM way/193535214
        "paroisse sainte-thérèse": { lat: 3.8602762, lon: 11.5626889 }, // OSM way/219330368
        "paroisse sainte-thérése de l'enfant": { lat: 3.8791739, lon: 11.5373291 }, // OSM way/192817920
        "paroisse st marc": { lat: 3.9691753, lon: 11.5952627 }, // OSM node/13287471498
        "paroisse tohé": { lat: 3.8698999, lon: 11.5135378 }, // OSM node/6308090940
        "paroisse universitaire saint-francois xavier": { lat: 3.8631815, lon: 11.5025099 }, // OSM node/5776915783
        "salle des fêtes de la paroisse": { lat: 3.8781052, lon: 11.4715239 }, // OSM way/219466472
        "sanctuaire marial ngoya": { lat: 3.9628371, lon: 11.4522893 }, // OSM node/12718780148
        "theologat spiritain de ngoya i": { lat: 3.9479720, lon: 11.4591299 }, // OSM node/1067272660
        "église baptiste": { lat: 3.8116216, lon: 11.5269267 }, // OSM way/219330424
        "église catholique orthodoxe byzantine cathédrale saint-michel archange": { lat: 3.8900927, lon: 11.4583603 }, // OSM way/219466518
        "église evangélique du cameroun paroise de nsimeyong": { lat: 3.8298968, lon: 11.4842076 }, // OSM way/217003136
        "église fraternelle luthérienne - paroisse de melen": { lat: 3.8663789, lon: 11.5025178 }, // OSM way/449117679
        "église presbyterienne du cameroun": { lat: 3.8775659, lon: 11.4526649 }, // OSM node/7156067134
        "église presbytérienne (site 1)": { lat: 3.8824172, lon: 11.5212089 }, // OSM node/6315935434
        "église presbytérienne (site 2)": { lat: 3.8980185, lon: 11.5849770 }, // OSM node/13287499849
        "église presbytérienne camerounaise (site 1)": { lat: 3.8766504, lon: 11.4834539 }, // OSM node/7156008863
        "église presbytérienne camerounaise (site 10)": { lat: 3.8233828, lon: 11.5049815 }, // OSM way/219330446
        "église presbytérienne camerounaise (site 11)": { lat: 3.8674850, lon: 11.5639500 }, // OSM way/219466523
        "église presbytérienne camerounaise (site 12)": { lat: 3.8729752, lon: 11.5068693 }, // OSM way/219466526
        "église presbytérienne camerounaise (site 13)": { lat: 3.8107341, lon: 11.4677923 }, // OSM way/604079868
        "église presbytérienne camerounaise (site 2)": { lat: 3.9258350, lon: 11.5890004 }, // OSM node/13287471477
        "église presbytérienne camerounaise (site 3)": { lat: 3.9243339, lon: 11.5424188 }, // OSM way/191823169
        "église presbytérienne camerounaise (site 4)": { lat: 3.8113760, lon: 11.5104896 }, // OSM way/219330433
        "église presbytérienne camerounaise (site 5)": { lat: 3.8378911, lon: 11.5409334 }, // OSM way/219330436
        "église presbytérienne camerounaise (site 6)": { lat: 3.8595551, lon: 11.5482865 }, // OSM way/219330438
        "église presbytérienne camerounaise (site 7)": { lat: 3.8118484, lon: 11.5409043 }, // OSM way/219330439
        "église presbytérienne camerounaise (site 8)": { lat: 3.7978215, lon: 11.5283973 }, // OSM way/219330440
        "église presbytérienne camerounaise (site 9)": { lat: 3.8102606, lon: 11.5291351 }, // OSM way/219330444
        "église presbytérienne camerounaise - chapelle de biteng": { lat: 3.8515341, lon: 11.5569994 }, // OSM way/219988845
        "église presbytérienne camerounaise awae": { lat: 3.8246099, lon: 11.5523112 }, // OSM way/219330447
        "église presbytérienne camerounaise chapelle bethléem de ngousso": { lat: 3.9027301, lon: 11.5555826 }, // OSM way/219557201
        "église presbytérienne camerounaise chapelle d'okolo": { lat: 3.9326280, lon: 11.5216719 }, // OSM way/219557202
        "église presbytérienne camerounaise chapelle judée": { lat: 3.8228284, lon: 11.5357248 }, // OSM way/193535489
        "église presbytérienne camerounaise chapelle siloé": { lat: 3.8252636, lon: 11.5392800 }, // OSM way/219330448
        "église presbytérienne camerounaise de nkolondom i": { lat: 3.9541621, lon: 11.5094859 }, // OSM way/219557205
        "église presbytérienne camerounaise marie golker": { lat: 3.8669361, lon: 11.5229389 }, // OSM node/6310583421
        "église presbytérienne camerounaise paroise mendong laodicée": { lat: 3.8311197, lon: 11.4670178 }, // OSM way/219330437
        "église presbytérienne camerounaise paroisse béthel": { lat: 3.8914562, lon: 11.4970863 }, // OSM way/219466528
        "église presbytérienne camerounaise paroisse de samarie": { lat: 3.8432017, lon: 11.5525630 }, // OSM way/219330452
        "église presbytérienne camerounaise paroisse galilée": { lat: 3.9522118, lon: 11.5251908 }, // OSM way/219557203
        "église presbytérienne camerounaise paroisse hikoa hogbe": { lat: 3.8637232, lon: 11.5593060 }, // OSM way/219330450
        "église presbytérienne camerounaise paroisse horeb": { lat: 3.8964523, lon: 11.5464550 }, // OSM way/219557204
        "église presbytérienne camerounaise paroisse margareth ann-chasse de biyem-assi": { lat: 3.8396528, lon: 11.4804886 }, // OSM way/219330435
        "église presbytérienne camerounaise paroisse tohi": { lat: 3.8582227, lon: 11.5674259 }, // OSM way/219330451
        "église presbytérienne camerounaise philadelphia mendong": { lat: 3.8401253, lon: 11.4654850 }, // OSM way/219330441
        "église presbytérienne camerounaise sion de mvog-betsi": { lat: 3.8637335, lon: 11.4833304 }, // OSM way/219330432
        "église presbytérienne camerounaise tohi": { lat: 3.8593901, lon: 11.4822271 }, // OSM way/219330443
        "église presbytérienne chrétienne": { lat: 3.8811313, lon: 11.5435322 }, // OSM way/192782947
        "église presbytérienne chétienne orthodoxe": { lat: 3.8045451, lon: 11.5280263 }, // OSM way/293578374
        "église presbytérienne réformée": { lat: 3.8632754, lon: 11.5352993 }, // OSM way/219330453
        "église syro-orthodoxe paroisse sainte-marthe": { lat: 3.8485891, lon: 11.5489985 }, // OSM way/219330455
        "église évangélique du cameroun (site 1)": { lat: 3.8846578, lon: 11.4549146 }, // OSM node/7156066757
        "église évangélique du cameroun (site 2)": { lat: 3.8596347, lon: 11.5622174 }, // OSM way/219330460
        "église évangélique du cameroun (site 3)": { lat: 3.8542468, lon: 11.5282554 }, // OSM way/219330461
        "église évangélique du cameroun (site 4)": { lat: 3.8976167, lon: 11.4960090 }, // OSM way/219466532
        "église évangélique du cameroun (site 5)": { lat: 3.8754883, lon: 11.4995218 }, // OSM way/219466533
        "église évangélique du cameroun (site 6)": { lat: 3.8708261, lon: 11.5420332 }, // OSM way/219466534
        "église évangélique du cameroun annexe de biyem-assi": { lat: 3.8156970, lon: 11.4788328 }, // OSM way/219330458
        "église évangélique du cameroun annexe de melen": { lat: 3.8611206, lon: 11.4815716 }, // OSM way/219330459
        "église évangélique du cameroun paroisse de biyem-assi": { lat: 3.8320163, lon: 11.4806099 }, // OSM way/217005254
        "église évangélique du cameroun paroisse de briqueterie ii": { lat: 3.8730645, lon: 11.5096062 }, // OSM way/219466536
        "église évangélique du cameroun paroisse de briquetterie i": { lat: 3.8732634, lon: 11.5108697 }, // OSM way/219466535
        "église évangélique du cameroun paroisse de melen": { lat: 3.8640563, lon: 11.4901288 }, // OSM way/219330462
        "église évangélique du cameroun rue manguiers": { lat: 3.8974639, lon: 11.5345851 }, // OSM way/219557206
        // --- QUARTIERS ET SECTEURS (103 lieux) ---
        "ayéné": { lat: 3.8411969, lon: 11.5193870 }, // OSM node/2225831705
        "carrefour abbia": { lat: 3.8690216, lon: 11.5170773 }, // OSM node/13731845259
        "carrefour accacia": { lat: 3.8409228, lon: 11.4886019 }, // OSM node/444747387
        "carrefour amadou": { lat: 3.8328954, lon: 11.5345141 }, // OSM node/2088926483
        "carrefour anguissa": { lat: 3.8615261, lon: 11.5374597 }, // OSM node/2088074044
        "carrefour awaé": { lat: 3.8304145, lon: 11.5515460 }, // OSM node/8130228951
        "carrefour bata nlongkak": { lat: 3.8891106, lon: 11.5224098 }, // OSM node/8213673419
        "carrefour belibi": { lat: 3.8667743, lon: 11.5396511 }, // OSM node/927194360
        "carrefour bonne fontaine": { lat: 3.9228460, lon: 11.5190396 }, // OSM node/14122212388
        "carrefour ceper": { lat: 3.8737784, lon: 11.5241832 }, // OSM node/2284209687
        "carrefour chapelle tkc": { lat: 3.8376866, lon: 11.4747919 }, // OSM node/2357132942
        "carrefour chefferie": { lat: 3.9259789, lon: 11.5296971 }, // OSM node/2277715308
        "carrefour coden": { lat: 3.8796366, lon: 11.5617199 }, // OSM node/7184373502
        "carrefour de l'amitié": { lat: 3.8254180, lon: 11.5367127 }, // OSM node/8130131234
        "carrefour de la chapelle": { lat: 3.9305512, lon: 11.5560226 }, // OSM node/7184368503
        "carrefour de la fraternite": { lat: 3.9305615, lon: 11.5300895 }, // OSM node/2277715315
        "carrefour de la résidence": { lat: 3.8356281, lon: 11.5521626 }, // OSM node/14108538470
        "carrefour edimo": { lat: 3.8571186, lon: 11.5551015 }, // OSM node/2088073859
        "carrefour ekoudoum": { lat: 3.8225370, lon: 11.5350553 }, // OSM node/14097779429
        "carrefour ekounou": { lat: 3.8444396, lon: 11.5415262 }, // OSM node/938644949
        "carrefour eldorado": { lat: 3.8639566, lon: 11.5282017 }, // OSM node/5804320690
        "carrefour elig-essono": { lat: 3.8707522, lon: 11.5238133 }, // OSM node/6684796032
        "carrefour eloundou": { lat: 3.8702893, lon: 11.5683616 }, // OSM node/1785983979
        "carrefour emia": { lat: 3.8623753, lon: 11.5040748 }, // OSM node/3632680388
        "carrefour enyeque": { lat: 3.8802463, lon: 11.4789968 }, // OSM node/2277708167
        "carrefour essomba": { lat: 3.8553020, lon: 11.5475887 }, // OSM node/7893114727
        "carrefour essono bar": { lat: 3.7969839, lon: 11.5276748 }, // OSM node/2323745518
        "carrefour etoudi": { lat: 3.9156242, lon: 11.5240382 }, // OSM node/2763622076
        "carrefour fouda": { lat: 3.8735554, lon: 11.5293967 }, // OSM node/5580506216
        "carrefour germaine": { lat: 3.8707231, lon: 11.5343370 }, // OSM node/401774931
        "carrefour golf": { lat: 3.8970532, lon: 11.4971656 }, // OSM node/2360448386
        "carrefour hysacam": { lat: 3.9264120, lon: 11.5608832 }, // OSM node/7184368502
        "carrefour hôtel hintel": { lat: 3.9027191, lon: 11.5458160 }, // OSM node/2003431391
        "carrefour hôtel le paradis": { lat: 3.8997083, lon: 11.5472974 }, // OSM node/1784953674
        "carrefour intendance": { lat: 3.8665145, lon: 11.5205145 }, // OSM node/2033571296
        "carrefour jamot": { lat: 3.8987864, lon: 11.5239767 }, // OSM node/3004965651
        "carrefour jouvence": { lat: 3.8283393, lon: 11.4796414 }, // OSM node/886129979
        "carrefour kaka": { lat: 3.8319231, lon: 11.4841874 }, // OSM node/2178472790
        "carrefour laboratoire meka": { lat: 3.8933702, lon: 11.5092818 }, // OSM node/2173322898
        "carrefour le banquier": { lat: 3.8850283, lon: 11.5672542 }, // OSM node/7184373503
        "carrefour lissouck": { lat: 3.8720668, lon: 11.5051237 }, // OSM node/443001343
        "carrefour mami cadeau okoui": { lat: 3.8402939, lon: 11.5528877 }, // OSM node/3482556465
        "carrefour mbankolo": { lat: 3.8964047, lon: 11.4913634 }, // OSM node/442117532
        "carrefour meec": { lat: 3.8695699, lon: 11.4850665 }, // OSM node/2285764948
        "carrefour messassi": { lat: 3.9419351, lon: 11.5184559 }, // OSM node/8324812529
        "carrefour mission": { lat: 3.9270231, lon: 11.4640617 }, // OSM node/1047237513
        "carrefour mvog-abang": { lat: 3.8087229, lon: 11.5293309 }, // OSM node/4460479577
        "carrefour nkol-ewoe": { lat: 3.8652957, lon: 11.5353435 }, // OSM node/927194578
        "carrefour nkolbisson": { lat: 3.8726726, lon: 11.4542006 }, // OSM node/9037731231
        "carrefour nkollo": { lat: 3.8423549, lon: 11.5973781 }, // OSM node/1365229872
        "carrefour nkomo": { lat: 3.8411033, lon: 11.5511921 }, // OSM node/11208429426
        "carrefour nkondengui": { lat: 3.8528330, lon: 11.5371247 }, // OSM node/938644942
        "carrefour noah muogo": { lat: 3.8912816, lon: 11.5670048 }, // OSM node/1784953461
        "carrefour nsam": { lat: 3.8267352, lon: 11.5077463 }, // OSM node/4243130498
        "carrefour obili": { lat: 3.8573380, lon: 11.4925322 }, // OSM node/429690890
        "carrefour oxfort": { lat: 3.9257702, lon: 11.5554090 }, // OSM node/7184368500
        "carrefour pakita mvog-ada": { lat: 3.8683999, lon: 11.5321449 }, // OSM node/10784778831
        "carrefour petit marché odza": { lat: 3.8015191, lon: 11.5339320 }, // OSM node/2137536740
        "carrefour rail ngousso": { lat: 3.9083359, lon: 11.5370099 }, // OSM node/2003119551
        "carrefour régie": { lat: 3.8955700, lon: 11.5230674 }, // OSM node/2265203146
        "carrefour sapeur mimboman": { lat: 3.8690166, lon: 11.5496985 }, // OSM node/2087895772
        "carrefour snh": { lat: 3.9009571, lon: 11.5162633 }, // OSM node/5804120747
        "carrefour sorcier": { lat: 3.9071129, lon: 11.5300207 }, // OSM node/1811689560
        "carrefour sous manguiers": { lat: 3.8503347, lon: 11.5546547 }, // OSM node/619207830
        "carrefour sous-préfecture": { lat: 3.8869237, lon: 11.5016607 }, // OSM node/2704018117
        "carrefour tankwa": { lat: 3.8785071, lon: 11.5576313 }, // OSM node/13534662553
        "carrefour tkc": { lat: 3.8409673, lon: 11.4774212 }, // OSM node/11208429430
        "carrefour tsimi": { lat: 3.8729381, lon: 11.4616068 }, // OSM node/2033304319
        "carrefour vallée nlongkak": { lat: 3.8928986, lon: 11.5228133 }, // OSM node/13195615140
        "carrefour vogt": { lat: 3.8442558, lon: 11.5013896 }, // OSM node/2155957220
        "carrefour warda [quartiers et secteurs]": { lat: 3.8717711, lon: 11.5147340 }, // OSM node/6110056799
        "carrefour wwf": { lat: 3.8879671, lon: 11.5098883 }, // OSM node/13015663749
        "carrefour yannick": { lat: 3.9086848, lon: 11.5283990 }, // OSM node/418297861
        "carrefour éleveur": { lat: 3.9005899, lon: 11.5576303 }, // OSM node/2764591308
        "ebogo city": { lat: 3.8544843, lon: 11.5001398 }, // OSM node/13806355098
        "entree foyer bandjoun": { lat: 3.8801425, lon: 11.5240574 }, // OSM node/2093006464
        "entrez fokou": { lat: 3.8607827, lon: 11.5970019 }, // OSM node/10538559031
        "entrée amity": { lat: 3.9106499, lon: 11.5702268 }, // OSM node/13101201834
        "entrée complexe": { lat: 3.9562871, lon: 11.5904810 }, // OSM node/13097091456
        "entrée edimo": { lat: 3.8590234, lon: 11.5564631 }, // OSM node/2088073941
        "entrée lycée": { lat: 3.8415458, lon: 11.5409317 }, // OSM node/2284173408
        "entrée pyramide": { lat: 3.8399975, lon: 11.4915988 }, // OSM node/13854398236
        "entrée soleil": { lat: 3.9318659, lon: 11.5804805 }, // OSM node/13005445192
        "entrée église": { lat: 3.9694509, lon: 11.5936161 }, // OSM node/13050894891
        "nkolmbong bethanie": { lat: 3.9321168, lon: 11.5428623 }, // OSM node/2227030341
        "okoui chefferie": { lat: 3.8427408, lon: 11.5596815 }, // OSM node/6110104625
        "oyom abang": { lat: 3.8797144, lon: 11.4696649 }, // OSM node/13177924724
        "place ahmadou ahidjo": { lat: 3.8614277, lon: 11.5204889 }, // OSM node/1892040724
        "place charles atangana": { lat: 3.8585217, lon: 11.5203342 }, // OSM node/2326332507
        "place d'awae": { lat: 3.8512593, lon: 11.5217909 }, // OSM node/2277689000
        "place de la réunification": { lat: 3.8524920, lon: 11.5134140 }, // OSM node/2089345010
        "place de nkondongo": { lat: 3.8554502, lon: 11.5255567 }, // OSM node/2089343016
        "place du rotary club": { lat: 3.8782171, lon: 11.5159840 }, // OSM node/2518638955
        "place elig-essono": { lat: 3.8722854, lon: 11.5243052 }, // OSM node/4208660284
        "place etoa-meki": { lat: 3.8822933, lon: 11.5236887 }, // OSM node/2092403080
        "place mvog-ada": { lat: 3.8631902, lon: 11.5268768 }, // OSM node/2091680144
        "pont de la gare": { lat: 3.8682025, lon: 11.5254406 }, // OSM node/619207917
        "pont de la laverie": { lat: 3.8929531, lon: 11.5422778 }, // OSM node/7184339734
        "rond-point damas": { lat: 3.8160548, lon: 11.4892748 }, // OSM node/5596187718
        "rond-point express": { lat: 3.8361255, lon: 11.4842414 }, // OSM node/2178449700
        "simbock": { lat: 3.8209702, lon: 11.4731585 }, // OSM node/5577874525
        "zone m": { lat: 3.8746821, lon: 11.4892694 }, // OSM node/2033459276
        "zone o": { lat: 3.8755630, lon: 11.4894512 }, // OSM node/2033466156
        // --- PARCS ET ÉQUIPEMENTS DE LOISIRS (30 lieux) ---
        "a.m.t club": { lat: 3.8534252, lon: 11.5162431 }, // OSM node/1987382964
        "body fitness": { lat: 3.8605552, lon: 11.4773954 }, // OSM way/219052043
        "bois des princes nord": { lat: 3.8705043, lon: 11.5025689 }, // OSM node/2033653157
        "boxe roisbet": { lat: 3.8710188, lon: 11.4759305 }, // OSM node/7166336570
        "centre technique de la fédération camerounaise de football": { lat: 3.7831579, lon: 11.5346190 }, // OSM way/237084655
        "club camtel": { lat: 3.8977613, lon: 11.5211719 }, // OSM way/237089539
        "complexe multisports de ngoulmekong": { lat: 3.9095972, lon: 11.5728980 }, // OSM way/1391072908
        "complexe sportif de ngoulmekong": { lat: 3.9101314, lon: 11.5723610 }, // OSM node/13114987552
        "complexe sportif marc vivien foe": { lat: 3.8418508, lon: 11.5656169 }, // OSM way/205659733
        "fitness club": { lat: 3.8976129, lon: 11.5026381 }, // OSM node/3372959694
        "forêt urbaine n°3": { lat: 3.9092113, lon: 11.5060112 }, // OSM relation/13486453
        "gymnase": { lat: 3.8703356, lon: 11.4962901 }, // OSM node/10218105918
        "injs": { lat: 3.8577016, lon: 11.5052785 }, // OSM way/192845429
        "jardin botanique": { lat: 3.8582000, lon: 11.4982003 }, // OSM node/11402597750
        "mballa 2 - stade congo": { lat: 3.9027483, lon: 11.5184553 }, // OSM node/13069251184
        "noah country club": { lat: 3.9069236, lon: 11.5269562 }, // OSM way/259170343
        "palais des sports de warda": { lat: 3.8742299, lon: 11.5120104 }, // OSM way/220772938
        "parcours vita": { lat: 3.9105339, lon: 11.4989716 }, // OSM way/583770928
        "petanque": { lat: 3.8535675, lon: 11.5159940 }, // OSM node/2040149863
        "piste cité universitaire": { lat: 3.8528306, lon: 11.4975759 }, // OSM node/11933038776
        "production": { lat: 3.8646788, lon: 11.4595434 }, // OSM way/1422647525
        "reposoire": { lat: 3.8641104, lon: 11.4599539 }, // OSM way/1422647524
        "rond-point bastos": { lat: 3.8989278, lon: 11.5051050 }, // OSM way/348383566
        "rond-point mendong": { lat: 3.8314033, lon: 11.4713997 }, // OSM way/585642261
        "saint anastasie": { lat: 3.8699377, lon: 11.5025494 }, // OSM node/2033641044
        "stade ahmadou ahidjo": { lat: 3.8855122, lon: 11.5406740 }, // OSM way/496137255
        "stade de l'université de soa": { lat: 3.9632202, lon: 11.5840675 }, // OSM node/13277607143
        "stade de la paix": { lat: 3.8687126, lon: 11.5009198 }, // OSM way/221314647
        "stade omnisport paul biya": { lat: 3.9509593, lon: 11.5405825 }, // OSM way/710755996
        "yaounde club": { lat: 3.9357295, lon: 11.5214488 }, // OSM way/219052074
        // --- SÉCURITÉ ET JUSTICE (25 lieux) ---
        "1ère région gendarmerie nationale": { lat: 3.8544782, lon: 11.5102944 }, // OSM way/192851393
        "christ nation church": { lat: 3.8253554, lon: 11.5458713 }, // OSM node/11263873838
        "commissariat central": { lat: 3.8696763, lon: 11.5175657 }, // OSM node/2283620503
        "commissariat central no 4": { lat: 3.8438022, lon: 11.5373746 }, // OSM node/5890542693
        "commissariat central numéro 1 de yaoundé": { lat: 3.8791875, lon: 11.5163559 }, // OSM node/4990494830
        "commissariat central n°3": { lat: 3.8352663, lon: 11.5088775 }, // OSM node/2304354422
        "cour suprême du cameroun": { lat: 3.8601855, lon: 11.5173027 }, // OSM way/192839536
        "direction de la police scientifique": { lat: 3.8602532, lon: 11.5192875 }, // OSM way/192839429
        "gendarmerie nationale brigade de nkolmesseng": { lat: 3.8847661, lon: 11.5570841 }, // OSM node/7181552177
        "gendarmerie_nationale_de_ngona": { lat: 3.8880416, lon: 11.5913312 }, // OSM node/12637393708
        "palais de justice": { lat: 3.8432618, lon: 11.5333219 }, // OSM way/192879614
        "palais de justice prison principales de yaoundé": { lat: 3.8569486, lon: 11.5424172 }, // OSM way/192867565
        "police scientifique et technique": { lat: 3.8744009, lon: 11.5284890 }, // OSM node/2283620504
        "poste de police 3è arrondissement": { lat: 3.8584612, lon: 11.5221662 }, // OSM way/221013846
        "poste de police charles atangana": { lat: 3.8584145, lon: 11.5209194 }, // OSM way/192842386
        "poste de police d'oyom abang": { lat: 3.8722764, lon: 11.4632735 }, // OSM node/7164816689
        "poste de police de la poste centrale": { lat: 3.8607397, lon: 11.5208287 }, // OSM way/221014307
        "poste de police de la vallée": { lat: 3.8596828, lon: 11.5102807 }, // OSM way/192846484
        "poste de police de melen": { lat: 3.8639101, lon: 11.4966533 }, // OSM node/5777010153
        "poste de police de mvan": { lat: 3.8249440, lon: 11.5169484 }, // OSM node/8989860117
        "poste de police mobile d'olézoa": { lat: 3.8442882, lon: 11.5136516 }, // OSM node/2033984240
        "poste de police n°1 du gmi": { lat: 3.7880222, lon: 11.4706810 }, // OSM node/2304354423
        "poste de police oyom-abang": { lat: 3.8729464, lon: 11.4622490 }, // OSM way/192800571
        "tribunal militaire": { lat: 3.8669450, lon: 11.5218189 }, // OSM node/4780953523
        "tribunal militaire de yaoundé": { lat: 3.8506834, lon: 11.5046712 }, // OSM node/12453172804
        // --- PATRIMOINE ET SITES TOURISTIQUES (18 lieux) ---
        "animaux empaillés": { lat: 3.8648282, lon: 11.4878007 }, // OSM way/192842105
        "blackitude museum": { lat: 3.8643269, lon: 11.5184328 }, // OSM node/6310400747
        "charles atangana": { lat: 3.8588309, lon: 11.5201854 }, // OSM way/220117510
        "eugène jamot": { lat: 3.8668414, lon: 11.5130720 }, // OSM node/5177886921
        "kamerun coopérative": { lat: 3.9441376, lon: 11.5516136 }, // OSM node/7980000786
        "marie statue": { lat: 3.8967326, lon: 11.4664320 }, // OSM node/2292701975
        "monument aux morts": { lat: 3.8548294, lon: 11.5106276 }, // OSM node/3463536118
        "monument de l'indépendace": { lat: 3.8728224, lon: 11.5175033 }, // OSM node/2441565574
        "monument de la réunification": { lat: 3.8524877, lon: 11.5133982 }, // OSM way/188121375
        "monument leclerc-eboué": { lat: 3.8610773, lon: 11.5192831 }, // OSM node/2292701978
        "musée": { lat: 3.8898475, lon: 11.5238549 }, // OSM way/193965513
        "musée ethnographique et d'histoire des peuples de la forêt d'afrique centrale": { lat: 3.8712749, lon: 11.5236132 }, // OSM node/4204481689
        "musée national": { lat: 3.8604695, lon: 11.5155616 }, // OSM way/188279621
        "rustick-home musée tmc": { lat: 3.8783899, lon: 11.4830667 }, // OSM node/7163440131
        "réunification monument": { lat: 3.8526969, lon: 11.5131796 }, // OSM node/2450876088
        "sainte croix": { lat: 3.8969960, lon: 11.4656937 }, // OSM node/2292701976
        "statue flamme jeux universitaire": { lat: 3.9624890, lon: 11.5835636 }, // OSM node/2997990131
        "statue jeux universitaire": { lat: 3.9634108, lon: 11.5851871 }, // OSM node/2997610891
    }
};
