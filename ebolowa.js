const configEbolowa = {
    nom: "Ebolowa",
    urlCSV:"",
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
        // --- BASE D'ORIGINE (1/3) ---
"hotel de ville d'ebolowa": { lat: 2.91777, lon: 11.14523, axe: true },
"prefecture du departement de la mvila": { lat: 2.92342, lon: 11.15976, axe: true },
"elecam antenne communale d'ebolowa": { lat: 2.92138, lon: 11.15974, axe: true },
"esir ebolowa (commissariat)": { lat: 2.92616, lon: 11.16254, axe: true },
"hopital regional d'ebolowa": { lat: 2.92506, lon: 11.15617, axe: true },
"11e bim": { lat: 2.92431, lon: 11.16054, axe: true },
"marche oyenga": { lat: 2.92471, lon: 11.15109, axe: true },
"cathedrale saints-anne-et-joachim d'abang": { lat: 2.93348, lon: 11.13413, axe: false },
"monument martin paul samba": { lat: 2.91042, lon: 11.14858, axe: true },
"services du gouverneur de la region du sud": { lat: 2.91921, lon: 11.14525, axe: true },

