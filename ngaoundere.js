
const configNgaoundere = {
    nom: "Ngaoundéré",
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
        "grand marche de ngaoundere": {
            lat: 7.3208735, lon: 13.5851934, axe: true
        },
        "lamidat de ngaoundere": {
            lat: 7.32094, lon: 13.58808, axe: true
        },
        "gare centrale de ngaoundere": {
            lat: 7.33842, lon: 13.58976, axe: true
        },
        "hopital regional de ngaoundere": {
            lat: 7.3264, lon: 13.5657, axe: true
        },
        "aeroport de ngaoundere": {
            lat: 7.35906, lon: 13.56009, axe: true
        }
    }
};
