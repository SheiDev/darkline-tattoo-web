(function () {
    const codigos = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
    const intlNames = {};
    function displayName(code, lang) {
        if (!intlNames[lang]) {
            try { intlNames[lang] = new Intl.DisplayNames([lang === "en" ? "en" : "es"], { type: "region" }); }
            catch (e) { intlNames[lang] = null; }
        }
        return intlNames[lang] ? intlNames[lang].of(code) || code : code;
    }
    function flagUrl(code) {
        const pais = String(code || "").trim().toUpperCase();
        if (!/^[A-Z]{2}$/.test(pais)) return "";
        return "/flag-icons/flags/4x3/" + pais.toLowerCase() + ".svg";
    }
    function fillSelect(select, lang, selected) {
        if (!select) return;
        const valor = selected == null ? select.value : String(selected).toUpperCase();
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = lang === "en" ? "Select a country" : "Selecciona un país";
        const opciones = codigos.map((code) => ({ code, name: displayName(code, lang) }));
        opciones.sort((a, b) => a.name.localeCompare(b.name, lang === "en" ? "en" : "es"));
        select.replaceChildren(placeholder, ...opciones.map(({ code, name }) => {
            const option = document.createElement("option");
            option.value = code;
            option.textContent = name;
            return option;
        }));
        select.value = valor;
    }
    window.DarklinePaises = { codigos, displayName, flagUrl, fillSelect };
})();
