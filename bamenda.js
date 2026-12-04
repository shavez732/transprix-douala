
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
            
        "hopital regional de bamenda": { lat: 5.95548, lon: 10.14415 },
        "aeroport de bamenda": { lat: 6.039239, lon: 10.122639 },
            lieux: {
        // --- MARCHÉS & ESPACES COMMERCIAUX ---
        "marche principal de bamenda": { lat: 5.95383, lon: 10.1509 },
        "marche alimentaire de bamenda": { lat: 5.95766, lon: 10.14755 },
        "congelcam bamenda": { lat: 5.95621, lon: 10.15132 },
                // --- MARCHÉS PUBLICS (BAMENDA) - BLOC 1 ---
        "marche de ntarinkon": { lat: 5.96872, lon: 10.14337 },
        "marche principal de nkwen": { lat: 5.963158, lon: 10.16874 },

        // --- SANTÉ ---
        "hopital regional de bamenda": { lat: 5.95548, lon: 10.14415 },
        "st louis clinic": { lat: 5.98117, lon: 10.17944 },

        // --- UNIVERSITÉS, LYCÉES & COLLÈGES ---
        "universite de bamenda (campus de bambili)": { lat: 6.01241, lon: 10.25744 },
        "st louis university institute (bamenda)": { lat: 5.98149, lon: 10.17893 },
        "government bilingual high school (gbhs bamenda)": { lat: 5.96916, lon: 10.15725 },
        "longla comprehensive college": { lat: 5.9708, lon: 10.14658 },
        "presbyterian secondary school": { lat: 5.94454, lon: 10.1451 },

        // --- ADMINISTRATIONS ---
        "conseil urbain de bamenda (bamenda urban council)": { lat: 5.97356, lon: 10.13644 },

        // --- SPORTS & LOISIRS ---
        "stade municipal de bamenda": { lat: 5.95636, lon: 10.14982 },
        "prescafe bamenda": { lat: 5.95672, lon: 10.15124 },

        // --- BANQUES ---
        "scb cameroun bamenda": { lat: 5.95748, lon: 10.15178 },
        "afriland first bank bamenda": { lat: 5.95729, lon: 10.15179 },

        // --- LIEUX DE CULTE ---
        "eglise sainte-theresia (azire street)": { lat: 5.96315, lon: 10.14973 },

        // --- TRANSPORTS ---
        "aeroport de bamenda": { lat: 6.03932, lon: 10.12209 }
    }
    }
};
