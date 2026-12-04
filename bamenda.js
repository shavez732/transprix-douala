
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
        "marche principal de bamenda": {
            lat: 5.95383, lon: 10.1509, axe: true
        },
        "marche alimentaire de bamenda": {
            lat: 5.95766, lon: 10.14755, axe: false
        },
        "hopital regional de bamenda": {
            lat: 5.95548, lon: 10.14415, axe: true
        },
        "stade municipal de bamenda": {
            lat: 5.95636, lon: 10.14982, axe: true
        },
        "aeroport de bamenda": {
            lat: 6.039239, lon: 10.122639, axe: true
        }
    }
};
