
const configMaroua = {
    nom: "Maroua",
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
        "marche central de maroua": {
            lat: 10.60421, lon: 14.33087, axe: true
        },
        "marche a betail de maroua": {
            lat: 10.58596, lon: 14.32179, axe: true
        },
        "hotel de ville de maroua": {
            lat: 10.58853, lon: 14.29283, axe: true
        },
        "hopital regional de maroua": {
            lat: 10.6020576, lon: 14.3136658, axe: true
        },
        "universite de maroua (campus kongola)": {
            lat: 10.64057, lon: 14.41454, axe: true
        },
        "aeroport de maroua-salak": {
            lat: 10.4514, lon: 14.2574, axe: true
        }
    }
};
