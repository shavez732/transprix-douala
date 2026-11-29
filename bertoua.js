// Début de l'objet de configuration bertoua.js incluant le barème tarifaire moto/taxi et les 5 premiers repères géolocalisés (Hôtel de Ville, CHR, Ancien Hôpital, Aéroport, Rond-point central).
const configBertoua = {
  nom: "Bertoua",
  urlCSV: "",
  bareme: function(km) { },
  lieux: {
    "communauté urbaine de bertoua (hôtel de ville)": { lat: 4.5778, lon: 13.6852, axe: true },
    "centre hospitalier régional de bertoua (nouveau chr)": { lat: 4.5839, lon: 13.6714, axe: true },
    "ancien hôpital régional de bertoua (rue de l'hôpital)": { lat: 4.5726, lon: 13.6980, axe: true },
    "aéroport de bertoua (kpokolota)": { lat: 4.5499, lon: 13.7259, axe: true },
    "rond-point central de bertoua (centre-ville)": { lat: 4.5755, lon: 13.6846, axe: true },
