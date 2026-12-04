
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
            
        // --- MARCHÉS & ESPACES COMMERCIAUX ---
        "marche principal de bamenda": { lat: 5.95383, lon: 10.1509 },
        "marche alimentaire de bamenda": { lat: 5.95766, lon: 10.14755 },
        "congelcam bamenda": { lat: 5.95621, lon: 10.15132 },
                // --- MARCHÉS PUBLICS (BAMENDA) - BLOC 1 ---
        "marche de ntarinkon": { lat: 5.96872, lon: 10.14337 },
        "marche principal de nkwen": { lat: 5.963158, lon: 10.16874 },
        "marche de mile 4 nkwen": { lat: 5.99286, lon: 10.18436 },
        // --- MARCHÉS PUBLICS & MARCHÉS DE PARCS (BAMENDA) - BLOC 2 ---
        "marche de nkwen (yaounde park)": { lat: 5.960424, lon: 10.169202 },
        "marche de mbengwi park": { lat: 5.955884, lon: 10.130364 },
        "marche aux fruits (site de nkwen)": { lat: 5.974308, lon: 10.16264 },
        "marche de bali (ntahturu park)": { lat: 5.97780, lon: 10.14320 },
        "marche de mile 8 (muwatsu park)": { lat: 6.0102778, lon: 10.1333333 },

                // --- SUPERMARKETS & COMMERCIAL SPACES (BAMENDA) - BLOC 7 ---
        "samba market": { lat: 5.9391913, lon: 10.1604355 },
        "the bunch supamarket": { lat: 5.948008, lon: 10.1675396 },
        "njeiforbi supermarket bakery": { lat: 5.9703718, lon: 10.1749868 },
        "keth shopping complex": { lat: 5.9735928, lon: 10.1762619 },
        // --- MARCHÉS ET ESPACES COMMERCIAUX DE BAMENDA - BLOC 4 ---
        "marche de ntarinkon (site food market)": { lat: 5.9545943, lon: 10.1471323 },
        "marche de bali park": { lat: 5.97780, lon: 10.14320 },
        "marche de mbengwi park": { lat: 5.955884, lon: 10.130364 },
        // --- MARCHÉS DE QUARTIER ET ESPACES COMMERCIAUX - BLOC 5 ---
        "marche de rendezvous junction": { lat: 5.969865, lon: 10.148758 },
        "marche de hotspot junction": { lat: 5.95428, lon: 10.183893 },
        "marche de back prison": { lat: 5.942728, lon: 10.164699 },

        // --- ENGLISH-NAMED COMMERCIAL SPACES & SUPERMARKETS - BAMENDA ---
        "new life supermarket": { lat: 5.9529042, lon: 10.1517647 },
        // --- SUPERMARKETS & COMMERCIAL SPACES (BAMENDA) - BLOC 8 ---
        "earlybird group international (ebg)": { lat: 5.9894321, lon: 10.1816152 },
        "oscar shop bamenda": { lat: 5.9690917, lon: 10.1427109 },
        "911 mini supermarket": { lat: 5.9590, lon: 10.1510 },
        "vatican shopping": { lat: 5.9710, lon: 10.1540 },
        // --- SHOPPING COMPLEXES & SUPERMARKETS (BAMENDA) - BLOC 9 ---
        "menda shopping complex": { lat: 5.9840375, lon: 10.1808906 },
        "kobi plaza building": { lat: 5.9587875, lon: 10.1484844 },
        "tassa business center": { lat: 5.9580375, lon: 10.1483281 },
        "new simplicity building": { lat: 5.9694125, lon: 10.1421719 },
        "kenwood business center": { lat: 5.9805125, lon: 10.1557969 },
        "911 mini supermarket": { lat: 5.9618375, lon: 10.1515469 },
        "fabulous company": { lat: 5.958 , lon: 10.14 },
                // --- MARCHÉS ET MARCHÉS INTERNES AUX AGENCES DE TRANSPORT ---
        "tarikum market strit": { lat: 5.9699375, lon: 10.1451875 },
        "marche interne de vatican express": { lat: 5.9615625, lon: 10.1530625 },
        "marche interne de guaranti express": { lat: 5.9605625, lon: 10.1493125 },
        "marche interne de moghamo express": { lat: 5.9595625, lon: 10.1566875 },
        "marche interne de mondial express": { lat: 5.9618125, lon: 10.1508125 },
        "marche interne de nso boyz express": { lat: 5.9890625, lon: 10.1831875 },
        "marche interne de symbol of unity express": { lat: 5.9524375, lon: 10.1470625 },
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
};
