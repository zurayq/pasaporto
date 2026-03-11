// All passports: ISO2, ISO3, ISO numeric (for world-atlas GeoJSON), name, and visa-free count
// Sorted by visaFree descending (Henley Passport Index 2024 approximate)
window.PASSPORTS = [
  { id: "JP", iso3: "JPN", num: "392", name: "Japan", visaFree: 193 },
  { id: "SG", iso3: "SGP", num: "702", name: "Singapore", visaFree: 192 },
  { id: "FR", iso3: "FRA", num: "250", name: "France", visaFree: 191 },
  { id: "DE", iso3: "DEU", num: "276", name: "Germany", visaFree: 191 },
  { id: "IT", iso3: "ITA", num: "380", name: "Italy", visaFree: 191 },
  { id: "ES", iso3: "ESP", num: "724", name: "Spain", visaFree: 191 },
  { id: "AT", iso3: "AUT", num: "40", name: "Austria", visaFree: 190 },
  { id: "FI", iso3: "FIN", num: "246", name: "Finland", visaFree: 190 },
  { id: "LU", iso3: "LUX", num: "442", name: "Luxembourg", visaFree: 190 },
  { id: "SE", iso3: "SWE", num: "752", name: "Sweden", visaFree: 190 },
  { id: "NL", iso3: "NLD", num: "528", name: "Netherlands", visaFree: 189 },
  { id: "BE", iso3: "BEL", num: "56", name: "Belgium", visaFree: 188 },
  { id: "DK", iso3: "DNK", num: "208", name: "Denmark", visaFree: 188 },
  { id: "IE", iso3: "IRL", num: "372", name: "Ireland", visaFree: 188 },
  { id: "PT", iso3: "PRT", num: "620", name: "Portugal", visaFree: 188 },
  { id: "CH", iso3: "CHE", num: "756", name: "Switzerland", visaFree: 188 },
  { id: "NO", iso3: "NOR", num: "578", name: "Norway", visaFree: 188 },
  { id: "GB", iso3: "GBR", num: "826", name: "United Kingdom", visaFree: 187 },
  { id: "NZ", iso3: "NZL", num: "554", name: "New Zealand", visaFree: 186 },
  { id: "AU", iso3: "AUS", num: "36", name: "Australia", visaFree: 185 },
  { id: "US", iso3: "USA", num: "840", name: "United States", visaFree: 185 },
  { id: "CA", iso3: "CAN", num: "124", name: "Canada", visaFree: 184 },
  { id: "GR", iso3: "GRC", num: "300", name: "Greece", visaFree: 184 },
  { id: "MT", iso3: "MLT", num: "470", name: "Malta", visaFree: 184 },
  { id: "CZ", iso3: "CZE", num: "203", name: "Czech Republic", visaFree: 183 },
  { id: "HU", iso3: "HUN", num: "348", name: "Hungary", visaFree: 183 },
  { id: "SK", iso3: "SVK", num: "703", name: "Slovakia", visaFree: 183 },
  { id: "PL", iso3: "POL", num: "616", name: "Poland", visaFree: 182 },
  { id: "LI", iso3: "LIE", num: "438", name: "Liechtenstein", visaFree: 182 },
  { id: "EE", iso3: "EST", num: "233", name: "Estonia", visaFree: 182 },
  { id: "LT", iso3: "LTU", num: "440", name: "Lithuania", visaFree: 182 },
  { id: "LV", iso3: "LVA", num: "428", name: "Latvia", visaFree: 182 },
  { id: "SI", iso3: "SVN", num: "705", name: "Slovenia", visaFree: 182 },
  { id: "IS", iso3: "ISL", num: "352", name: "Iceland", visaFree: 181 },
  { id: "SM", iso3: "SMR", num: "674", name: "San Marino", visaFree: 181 },
  { id: "MC", iso3: "MCO", num: "492", name: "Monaco", visaFree: 181 },
  { id: "HR", iso3: "HRV", num: "191", name: "Croatia", visaFree: 180 },
  { id: "CY", iso3: "CYP", num: "196", name: "Cyprus", visaFree: 180 },
  { id: "MY", iso3: "MYS", num: "458", name: "Malaysia", visaFree: 180 },
  { id: "BG", iso3: "BGR", num: "100", name: "Bulgaria", visaFree: 179 },
  { id: "RO", iso3: "ROU", num: "642", name: "Romania", visaFree: 179 },
  { id: "KR", iso3: "KOR", num: "410", name: "South Korea", visaFree: 177 },
  { id: "HK", iso3: "HKG", num: "344", name: "Hong Kong", visaFree: 168 },
  { id: "BS", iso3: "BHS", num: "44", name: "Bahamas", visaFree: 162 },
  { id: "KN", iso3: "KNA", num: "659", name: "Saint Kitts & Nevis", visaFree: 158 },
  { id: "UA", iso3: "UKR", num: "804", name: "Ukraine", visaFree: 147 },
  { id: "AR", iso3: "ARG", num: "32", name: "Argentina", visaFree: 171 },
  { id: "BR", iso3: "BRA", num: "76", name: "Brazil", visaFree: 171 },
  { id: "CL", iso3: "CHL", num: "152", name: "Chile", visaFree: 165 },
  { id: "BB", iso3: "BRB", num: "52", name: "Barbados", visaFree: 160 },
  { id: "MX", iso3: "MEX", num: "484", name: "Mexico", visaFree: 160 },
  { id: "TT", iso3: "TTO", num: "780", name: "Trinidad & Tobago", visaFree: 149 },
  { id: "AG", iso3: "ATG", num: "28", name: "Antigua & Barbuda", visaFree: 149 },
  { id: "MU", iso3: "MUS", num: "480", name: "Mauritius", visaFree: 146 },
  { id: "LC", iso3: "LCA", num: "662", name: "Saint Lucia", visaFree: 148 },
  { id: "VC", iso3: "VCT", num: "670", name: "Saint Vincent", visaFree: 146 },
  { id: "SC", iso3: "SYC", num: "690", name: "Seychelles", visaFree: 145 },
  { id: "GD", iso3: "GRD", num: "308", name: "Grenada", visaFree: 145 },
  { id: "TW", iso3: "TWN", num: "158", name: "Taiwan", visaFree: 140 },
  { id: "MO", iso3: "MAC", num: "446", name: "Macao", visaFree: 140 },
  { id: "CO", iso3: "COL", num: "170", name: "Colombia", visaFree: 140 },
  { id: "DM", iso3: "DMA", num: "212", name: "Dominica", visaFree: 143 },
  { id: "UY", iso3: "URY", num: "858", name: "Uruguay", visaFree: 156 },
  { id: "AE", iso3: "ARE", num: "784", name: "UAE", visaFree: 185 },
  { id: "PY", iso3: "PRY", num: "600", name: "Paraguay", visaFree: 131 },
  { id: "PE", iso3: "PER", num: "604", name: "Peru", visaFree: 133 },
  { id: "CR", iso3: "CRI", num: "188", name: "Costa Rica", visaFree: 151 },
  { id: "PA", iso3: "PAN", num: "591", name: "Panama", visaFree: 148 },
  { id: "JM", iso3: "JAM", num: "388", name: "Jamaica", visaFree: 132 },
  { id: "SV", iso3: "SLV", num: "222", name: "El Salvador", visaFree: 127 },
  { id: "GT", iso3: "GTM", num: "320", name: "Guatemala", visaFree: 116 },
  { id: "BZ", iso3: "BLZ", num: "84", name: "Belize", visaFree: 116 },
  { id: "HN", iso3: "HND", num: "340", name: "Honduras", visaFree: 114 },
  { id: "NI", iso3: "NIC", num: "558", name: "Nicaragua", visaFree: 112 },
  { id: "VE", iso3: "VEN", num: "862", name: "Venezuela", visaFree: 113 },
  { id: "EC", iso3: "ECU", num: "218", name: "Ecuador", visaFree: 96 },
  { id: "BO", iso3: "BOL", num: "68", name: "Bolivia", visaFree: 84 },
  { id: "SR", iso3: "SUR", num: "740", name: "Suriname", visaFree: 77 },
  { id: "GY", iso3: "GUY", num: "328", name: "Guyana", visaFree: 105 },
  { id: "KH", iso3: "KHM", num: "116", name: "Cambodia", visaFree: 53 },
  { id: "ID", iso3: "IDN", num: "360", name: "Indonesia", visaFree: 76 },
  { id: "LA", iso3: "LAO", num: "418", name: "Laos", visaFree: 52 },
  { id: "MM", iso3: "MMR", num: "104", name: "Myanmar", visaFree: 29 },
  { id: "PH", iso3: "PHL", num: "608", name: "Philippines", visaFree: 67 },
  { id: "TH", iso3: "THA", num: "764", name: "Thailand", visaFree: 77 },
  { id: "VN", iso3: "VNM", num: "704", name: "Vietnam", visaFree: 55 },
  { id: "BN", iso3: "BRN", num: "96", name: "Brunei", visaFree: 101 },
  { id: "CN", iso3: "CHN", num: "156", name: "China", visaFree: 85 },
  { id: "IN", iso3: "IND", num: "356", name: "India", visaFree: 60 },
  { id: "LK", iso3: "LKA", num: "144", name: "Sri Lanka", visaFree: 45 },
  { id: "NP", iso3: "NPL", num: "524", name: "Nepal", visaFree: 43 },
  { id: "BD", iso3: "BGD", num: "50", name: "Bangladesh", visaFree: 44 },
  { id: "BT", iso3: "BTN", num: "64", name: "Bhutan", visaFree: 52 },
  { id: "PK", iso3: "PAK", num: "586", name: "Pakistan", visaFree: 35 },
  { id: "MV", iso3: "MDV", num: "462", name: "Maldives", visaFree: 90 },
  { id: "MN", iso3: "MNG", num: "496", name: "Mongolia", visaFree: 62 },
  { id: "KZ", iso3: "KAZ", num: "398", name: "Kazakhstan", visaFree: 73 },
  { id: "UZ", iso3: "UZB", num: "860", name: "Uzbekistan", visaFree: 70 },
  { id: "TJ", iso3: "TJK", num: "762", name: "Tajikistan", visaFree: 41 },
  { id: "KG", iso3: "KGZ", num: "417", name: "Kyrgyzstan", visaFree: 62 },
  { id: "TM", iso3: "TKM", num: "795", name: "Turkmenistan", visaFree: 33 },
  { id: "AM", iso3: "ARM", num: "51", name: "Armenia", visaFree: 68 },
  { id: "AZ", iso3: "AZE", num: "31", name: "Azerbaijan", visaFree: 70 },
  { id: "GE", iso3: "GEO", num: "268", name: "Georgia", visaFree: 116 },
  { id: "RU", iso3: "RUS", num: "643", name: "Russia", visaFree: 119 },
  { id: "BY", iso3: "BLR", num: "112", name: "Belarus", visaFree: 79 },
  { id: "MD", iso3: "MDA", num: "498", name: "Moldova", visaFree: 123 },
  { id: "AL", iso3: "ALB", num: "8", name: "Albania", visaFree: 125 },
  { id: "MK", iso3: "MKD", num: "807", name: "North Macedonia", visaFree: 120 },
  { id: "RS", iso3: "SRB", num: "688", name: "Serbia", visaFree: 138 },
  { id: "BA", iso3: "BIH", num: "70", name: "Bosnia & Herzegovina", visaFree: 124 },
  { id: "ME", iso3: "MNE", num: "499", name: "Montenegro", visaFree: 126 },
  { id: "XK", iso3: "XKX", num: "0", name: "Kosovo", visaFree: 122 },
  { id: "TR", iso3: "TUR", num: "792", name: "Turkey", visaFree: 117 },
  { id: "PS", iso3: "PSE", num: "275", name: "Palestine", visaFree: 11 },
  { id: "JO", iso3: "JOR", num: "400", name: "Jordan", visaFree: 79 },
  { id: "LB", iso3: "LBN", num: "422", name: "Lebanon", visaFree: 43 },
  { id: "SY", iso3: "SYR", num: "760", name: "Syria", visaFree: 29 },
  { id: "IQ", iso3: "IRQ", num: "368", name: "Iraq", visaFree: 30 },
  { id: "IR", iso3: "IRN", num: "364", name: "Iran", visaFree: 43 },
  { id: "AF", iso3: "AFG", num: "4", name: "Afghanistan", visaFree: 28 },
  { id: "SA", iso3: "SAU", num: "682", name: "Saudi Arabia", visaFree: 85 },
  { id: "KW", iso3: "KWT", num: "414", name: "Kuwait", visaFree: 100 },
  { id: "BH", iso3: "BHR", num: "48", name: "Bahrain", visaFree: 114 },
  { id: "QA", iso3: "QAT", num: "634", name: "Qatar", visaFree: 100 },
  { id: "OM", iso3: "OMN", num: "512", name: "Oman", visaFree: 80 },
  { id: "YE", iso3: "YEM", num: "887", name: "Yemen", visaFree: 37 },
  { id: "EG", iso3: "EGY", num: "818", name: "Egypt", visaFree: 51 },
  { id: "LY", iso3: "LBY", num: "434", name: "Libya", visaFree: 48 },
  { id: "TN", iso3: "TUN", num: "788", name: "Tunisia", visaFree: 79 },
  { id: "DZ", iso3: "DZA", num: "12", name: "Algeria", visaFree: 52 },
  { id: "MA", iso3: "MAR", num: "504", name: "Morocco", visaFree: 69 },
  { id: "MR", iso3: "MRT", num: "478", name: "Mauritania", visaFree: 57 },
  { id: "ML", iso3: "MLI", num: "466", name: "Mali", visaFree: 55 },
  { id: "NE", iso3: "NER", num: "562", name: "Niger", visaFree: 54 },
  { id: "TD", iso3: "TCD", num: "148", name: "Chad", visaFree: 51 },
  { id: "SD", iso3: "SDN", num: "729", name: "Sudan", visaFree: 48 },
  { id: "SS", iso3: "SSD", num: "728", name: "South Sudan", visaFree: 45 },
  { id: "ER", iso3: "ERI", num: "232", name: "Eritrea", visaFree: 38 },
  { id: "SO", iso3: "SOM", num: "706", name: "Somalia", visaFree: 34 },
  { id: "ET", iso3: "ETH", num: "231", name: "Ethiopia", visaFree: 46 },
  { id: "DJ", iso3: "DJI", num: "262", name: "Djibouti", visaFree: 55 },
  { id: "KE", iso3: "KEN", num: "404", name: "Kenya", visaFree: 75 },
  { id: "UG", iso3: "UGA", num: "800", name: "Uganda", visaFree: 64 },
  { id: "TZ", iso3: "TZA", num: "834", name: "Tanzania", visaFree: 55 },
  { id: "RW", iso3: "RWA", num: "646", name: "Rwanda", visaFree: 90 },
  { id: "BI", iso3: "BDI", num: "108", name: "Burundi", visaFree: 44 },
  { id: "CD", iso3: "COD", num: "180", name: "DR Congo", visaFree: 39 },
  { id: "CG", iso3: "COG", num: "178", name: "Republic of Congo", visaFree: 53 },
  { id: "CF", iso3: "CAF", num: "140", name: "Central African Republic", visaFree: 36 },
  { id: "CM", iso3: "CMR", num: "120", name: "Cameroon", visaFree: 52 },
  { id: "GQ", iso3: "GNQ", num: "226", name: "Equatorial Guinea", visaFree: 45 },
  { id: "GA", iso3: "GAB", num: "266", name: "Gabon", visaFree: 60 },
  { id: "ST", iso3: "STP", num: "678", name: "São Tomé & Príncipe", visaFree: 75 },
  { id: "AO", iso3: "AGO", num: "24", name: "Angola", visaFree: 51 },
  { id: "ZM", iso3: "ZMB", num: "894", name: "Zambia", visaFree: 65 },
  { id: "ZW", iso3: "ZWE", num: "716", name: "Zimbabwe", visaFree: 65 },
  { id: "MZ", iso3: "MOZ", num: "508", name: "Mozambique", visaFree: 54 },
  { id: "MW", iso3: "MWI", num: "454", name: "Malawi", visaFree: 85 },
  { id: "MG", iso3: "MDG", num: "450", name: "Madagascar", visaFree: 60 },
  { id: "ZA", iso3: "ZAF", num: "710", name: "South Africa", visaFree: 103 },
  { id: "LS", iso3: "LSO", num: "426", name: "Lesotho", visaFree: 78 },
  { id: "SZ", iso3: "SWZ", num: "748", name: "Eswatini", visaFree: 82 },
  { id: "BW", iso3: "BWA", num: "72", name: "Botswana", visaFree: 75 },
  { id: "NA", iso3: "NAM", num: "516", name: "Namibia", visaFree: 76 },
  { id: "NG", iso3: "NGA", num: "566", name: "Nigeria", visaFree: 47 },
  { id: "GH", iso3: "GHA", num: "288", name: "Ghana", visaFree: 66 },
  { id: "CI", iso3: "CIV", num: "384", name: "Ivory Coast", visaFree: 60 },
  { id: "BF", iso3: "BFA", num: "854", name: "Burkina Faso", visaFree: 55 },
  { id: "SN", iso3: "SEN", num: "686", name: "Senegal", visaFree: 71 },
  { id: "GN", iso3: "GIN", num: "324", name: "Guinea", visaFree: 51 },
  { id: "GW", iso3: "GNB", num: "624", name: "Guinea-Bissau", visaFree: 55 },
  { id: "SL", iso3: "SLE", num: "694", name: "Sierra Leone", visaFree: 51 },
  { id: "LR", iso3: "LBR", num: "430", name: "Liberia", visaFree: 51 },
  { id: "TG", iso3: "TGO", num: "768", name: "Togo", visaFree: 58 },
  { id: "BJ", iso3: "BEN", num: "204", name: "Benin", visaFree: 62 },
  { id: "GM", iso3: "GMB", num: "270", name: "Gambia", visaFree: 57 },
  { id: "CV", iso3: "CPV", num: "132", name: "Cape Verde", visaFree: 75 },
  { id: "KM", iso3: "COM", num: "174", name: "Comoros", visaFree: 43 },
  { id: "CU", iso3: "CUB", num: "192", name: "Cuba", visaFree: 66 },
  { id: "DO", iso3: "DOM", num: "214", name: "Dominican Republic", visaFree: 88 },
  { id: "HT", iso3: "HTI", num: "332", name: "Haiti", visaFree: 51 },
  { id: "FJ", iso3: "FJI", num: "242", name: "Fiji", visaFree: 89 },
  { id: "PG", iso3: "PNG", num: "598", name: "Papua New Guinea", visaFree: 49 },
  { id: "SB", iso3: "SLB", num: "90", name: "Solomon Islands", visaFree: 97 },
  { id: "VU", iso3: "VUT", num: "548", name: "Vanuatu", visaFree: 110 },
  { id: "WS", iso3: "WSM", num: "882", name: "Samoa", visaFree: 131 },
  { id: "TO", iso3: "TON", num: "776", name: "Tonga", visaFree: 123 },
  { id: "KI", iso3: "KIR", num: "296", name: "Kiribati", visaFree: 88 },
  { id: "MH", iso3: "MHL", num: "584", name: "Marshall Islands", visaFree: 88 },
  { id: "FM", iso3: "FSM", num: "583", name: "Micronesia", visaFree: 88 },
  { id: "PW", iso3: "PLW", num: "585", name: "Palau", visaFree: 88 },
  { id: "NR", iso3: "NRU", num: "520", name: "Nauru", visaFree: 88 },
  { id: "TV", iso3: "TUV", num: "798", name: "Tuvalu", visaFree: 88 },
  { id: "KP", iso3: "PRK", num: "408", name: "North Korea", visaFree: 40 },
  { id: "CU", iso3: "CUB", num: "192", name: "Cuba", visaFree: 66 },
];

// Build lookup maps
window.PASSPORT_MAP = {};
window.NUMERIC_MAP = {};

// Deduplicate the array first
const _seen = new Set();
window.PASSPORTS = window.PASSPORTS.filter(p => {
  if (_seen.has(p.id)) return false;
  _seen.add(p.id);
  return true;
});

window.PASSPORTS.forEach(p => {
  window.PASSPORT_MAP[p.id] = p;
  if (p.num && p.num !== "0") window.NUMERIC_MAP[p.num] = p.id;
});

// ── Complete ISO numeric → ISO-2 map for world-atlas countries-110m.json ──────
// Fills in ALL countries the globe may render: entries in passports array take
// precedence; this table only adds what's missing (e.g. Kosovo=888, Taiwan=158).
(function buildFullNumericMap() {
  var TABLE = {
    "4": "AF", "8": "AL", "12": "DZ", "24": "AO", "28": "AG", "31": "AZ", "32": "AR",
    "36": "AU", "40": "AT", "44": "BS", "48": "BH", "50": "BD", "51": "AM", "52": "BB",
    "56": "BE", "64": "BT", "68": "BO", "70": "BA", "72": "BW", "76": "BR", "84": "BZ",
    "90": "SB", "96": "BN", "100": "BG", "104": "MM", "108": "BI", "112": "BY",
    "116": "KH", "120": "CM", "124": "CA", "132": "CV", "140": "CF", "144": "LK",
    "148": "TD", "152": "CL", "156": "CN", "158": "TW", "170": "CO", "174": "KM",
    "178": "CG", "180": "CD", "188": "CR", "191": "HR", "192": "CU", "196": "CY",
    "203": "CZ", "204": "BJ", "208": "DK", "212": "DM", "214": "DO", "218": "EC",
    "222": "SV", "226": "GQ", "231": "ET", "232": "ER", "233": "EE", "242": "FJ",
    "246": "FI", "250": "FR", "262": "DJ", "266": "GA", "268": "GE", "270": "GM",
    "275": "PS", "276": "DE", "288": "GH", "296": "KI", "300": "GR", "308": "GD",
    "320": "GT", "324": "GN", "328": "GY", "332": "HT", "336": "VA", "340": "HN",
    "344": "HK", "348": "HU", "356": "IN", "360": "ID", "364": "IR", "368": "IQ",
    "372": "IE", "376": "IL", "380": "IT", "388": "JM", "392": "JP", "398": "KZ",
    "400": "JO", "404": "KE", "408": "KP", "410": "KR", "414": "KW", "417": "KG",
    "418": "LA", "422": "LB", "426": "LS", "428": "LV", "430": "LR", "434": "LY",
    "438": "LI", "440": "LT", "442": "LU", "446": "MO", "450": "MG", "454": "MW",
    "458": "MY", "462": "MV", "466": "ML", "470": "MT", "478": "MR", "480": "MU",
    "484": "MX", "492": "MC", "496": "MN", "498": "MD", "499": "ME", "504": "MA",
    "508": "MZ", "512": "OM", "516": "NA", "520": "NR", "524": "NP", "528": "NL",
    "548": "VU", "554": "NZ", "558": "NI", "562": "NE", "566": "NG", "578": "NO",
    "583": "FM", "584": "MH", "585": "PW", "586": "PK", "591": "PA", "598": "PG",
    "600": "PY", "604": "PE", "608": "PH", "616": "PL", "620": "PT", "624": "GW",
    "626": "TL", "634": "QA", "642": "RO", "643": "RU", "646": "RW", "659": "KN",
    "662": "LC", "670": "VC", "674": "SM", "678": "ST", "682": "SA", "686": "SN",
    "688": "RS", "694": "SL", "703": "SK", "704": "VN", "705": "SI", "706": "SO",
    "710": "ZA", "716": "ZW", "724": "ES", "728": "SS", "729": "SD", "740": "SR",
    "748": "SZ", "752": "SE", "756": "CH", "760": "SY", "762": "TJ", "764": "TH",
    "768": "TG", "776": "TO", "780": "TT", "784": "AE", "788": "TN", "792": "TR",
    "795": "TM", "798": "TV", "800": "UG", "804": "UA", "807": "MK", "818": "EG",
    "826": "GB", "834": "TZ", "840": "US", "854": "BF", "858": "UY", "860": "UZ",
    "862": "VE", "882": "WS", "887": "YE", "894": "ZM",
    "376": "PS",
    "888": "XK"
  };
  Object.keys(TABLE).forEach(function (num) {
    if (!window.NUMERIC_MAP[num]) window.NUMERIC_MAP[num] = TABLE[num];
  });
})();

// Flag emoji utility (must exist before globe.js uses it)
if (!window.isoToFlag) {
  window.isoToFlag = function (iso2) {
    if (!iso2 || iso2.length !== 2) return '\uD83C\uDFF3';
    return String.fromCodePoint(
      iso2.toUpperCase().charCodeAt(0) - 65 + 0x1F1E6,
      iso2.toUpperCase().charCodeAt(1) - 65 + 0x1F1E6
    );
  };
}

// Apply real visa-free counts from the passport-index-dataset (loaded by visa_data.js)
// This runs after visa_data.js is loaded (scripts are in order in index.html)
function _applyRealCounts() {
  if (!window.VF_COUNTS) return;
  window.PASSPORTS.forEach(p => {
    if (window.VF_COUNTS[p.id] !== undefined) {
      p.visaFree = window.VF_COUNTS[p.id];
    }
  });

  // Add any passports in the dataset that we don't have in our list
  // (uses a minimal stub — name = ISO2 since we don't have full name)
  const EXTRA_NAMES = {
    'PS': 'Palestine', 'TL': 'Timor-Leste', 'SS': 'South Sudan',
    'VA': 'Vatican City', 'SM': 'San Marino', 'MC': 'Monaco',
    'LI': 'Liechtenstein', 'AD': 'Andorra', 'XK': 'Kosovo',
    'MO': 'Macao', 'HK': 'Hong Kong', 'TW': 'Taiwan',
  };
  Object.keys(window.VF_COUNTS).forEach(iso2 => {
    if (!window.PASSPORT_MAP[iso2]) {
      const stub = {
        id: iso2, iso3: iso2, num: '0',
        name: EXTRA_NAMES[iso2] || iso2,
        visaFree: window.VF_COUNTS[iso2]
      };
      window.PASSPORTS.push(stub);
      window.PASSPORT_MAP[iso2] = stub;
    }
  });
}

// If visa_data.js already loaded (it's listed before passports.js shouldn't happen,
// but just in case), apply immediately; otherwise it will be invoked by visa_data.js
if (window.VF_COUNTS) {
  _applyRealCounts();
} else {
  window._applyRealCounts = _applyRealCounts;
}

