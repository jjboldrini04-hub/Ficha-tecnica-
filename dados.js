const CATALOGO_INICIAL = [
  {
    id: "rampage-rt-2026",
    marca: "RAM",
    modelo: "Rampage R/T 2.0 Turbo 16V",
    ano: 2026,
    codigoFipe: "083019-4",
    fipeAtual: 202702,
    motor: "2.0 Turbo (GME T4 / Hurricane 4)",
    potenciaCv: 272,
    torqueKgfm: 40.8,
    cambio: "Automático 9 marchas (ZF 9HP48)",
    zeroACem: 6.9,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 179953 },
      { ano: 2025, valor: 192295 },
      { ano: 2026, valor: 202702 }
    ]
  },
  {
    id: "ranger-limited-v6-2026",
    marca: "Ford",
    modelo: "Ranger Limited 3.0 V6 Turbo Diesel",
    ano: 2026,
    codigoFipe: "003497-5",
    fipeAtual: 319900,
    motor: "3.0 V6 Turbo Diesel (Lion)",
    potenciaCv: 250,
    torqueKgfm: 61.2,
    cambio: "Automático 10 marchas (10R80)",
    zeroACem: 9.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 289500 },
      { ano: 2025, valor: 304200 },
      { ano: 2026, valor: 319900 }
    ]
  },
  {
    id: "hilux-srx-2025",
    marca: "Toyota",
    modelo: "Hilux SRX 2.8 TDI 4x4",
    ano: 2025,
    codigoFipe: "002142-3",
    fipeAtual: 298500,
    motor: "2.8 16V Turbo Diesel (1GD-FTV)",
    potenciaCv: 204,
    torqueKgfm: 50.9,
    cambio: "Automático 6 marchas",
    zeroACem: 10.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 274000 },
      { ano: 2024, valor: 286200 },
      { ano: 2025, valor: 298500 }
    ]
  },
  {
    id: "s10-high-country-2025",
    marca: "Chevrolet",
    modelo: "S10 High Country 2.8 TD 4x4",
    ano: 2025,
    codigoFipe: "004416-4",
    fipeAtual: 289900,
    motor: "2.8 16V Turbo Diesel (Duramax)",
    potenciaCv: 207,
    torqueKgfm: 52.0,
    cambio: "Automático 8 marchas",
    zeroACem: 9.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 258000 },
      { ano: 2024, valor: 273500 },
      { ano: 2025, valor: 289900 }
    ]
  },
  {
    id: "amarok-v6-extreme-2025",
    marca: "Volkswagen",
    modelo: "Amarok Extreme 3.0 V6 TDI 4Motion",
    ano: 2025,
    codigoFipe: "005483-6",
    fipeAtual: 314900,
    motor: "3.0 V6 24V Turbo Diesel",
    potenciaCv: 258,
    torqueKgfm: 59.1,
    cambio: "Automático 8 marchas (ZF 8HP)",
    zeroACem: 7.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 285000 },
      { ano: 2024, valor: 299800 },
      { ano: 2025, valor: 314900 }
    ]
  },
  {
    id: "toro-ultra-2024",
    marca: "Fiat",
    modelo: "Toro Ultra 2.0 Turbo Diesel 4x4",
    ano: 2024,
    codigoFipe: "001525-3",
    fipeAtual: 184500,
    motor: "2.0 16V Multijet II Turbo Diesel",
    potenciaCv: 170,
    torqueKgfm: 35.7,
    cambio: "Automático 9 marchas",
    zeroACem: 10.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 168900 },
      { ano: 2023, valor: 176400 },
      { ano: 2024, valor: 184500 }
    ]
  },
  {
    id: "strada-ranch-2025",
    marca: "Fiat",
    modelo: "Strada Ranch 1.0 Turbo 200 Flex",
    ano: 2025,
    codigoFipe: "001569-5",
    fipeAtual: 132900,
    motor: "1.0 12V GSE Turbo Flex (T200)",
    potenciaCv: 130,
    torqueKgfm: 20.4,
    cambio: "Automático CVT (7 marchas simuladas)",
    zeroACem: 9.5,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 126500 },
      { ano: 2025, valor: 132900 }
    ]
  },
  {
    id: "compass-blackhawk-2025",
    marca: "Jeep",
    modelo: "Compass Blackhawk 2.0 Turbo 4x4",
    ano: 2025,
    codigoFipe: "017096-8",
    fipeAtual: 268900,
    motor: "2.0 16V Turbo Gasolina (Hurricane 4)",
    potenciaCv: 272,
    torqueKgfm: 40.8,
    cambio: "Automático 9 marchas",
    zeroACem: 6.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 259900 },
      { ano: 2025, valor: 268900 }
    ]
  },
  {
    id: "commander-overland-2024",
    marca: "Jeep",
    modelo: "Commander Overland 2.0 TD380 4x4",
    ano: 2024,
    codigoFipe: "017082-8",
    fipeAtual: 249800,
    motor: "2.0 16V Turbo Diesel",
    potenciaCv: 170,
    torqueKgfm: 38.7,
    cambio: "Automático 9 marchas",
    zeroACem: 11.6,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 234000 },
      { ano: 2023, valor: 241500 },
      { ano: 2024, valor: 249800 }
    ]
  },
  {
    id: "corolla-cross-xrx-hybrid-2025",
    marca: "Toyota",
    modelo: "Corolla Cross XRX 1.8 Hybrid Flex",
    ano: 2025,
    codigoFipe: "002204-7",
    fipeAtual: 198400,
    motor: "1.8 16V VVT-i + Motor Elétrico",
    potenciaCv: 122,
    torqueKgfm: 16.6,
    cambio: "Automático Hybrid Transaxle CVT",
    zeroACem: 13.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 185200 },
      { ano: 2024, valor: 191800 },
      { ano: 2025, valor: 198400 }
    ]
  },
  {
    id: "hrv-touring-2024",
    marca: "Honda",
    modelo: "HR-V Touring 1.5 DI VTEC Turbo Flex",
    ano: 2024,
    codigoFipe: "014102-0",
    fipeAtual: 186900,
    motor: "1.5 16V Turbo Flex",
    potenciaCv: 177,
    torqueKgfm: 24.5,
    cambio: "Automático CVT (7 marchas simuladas)",
    zeroACem: 8.9,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 179500 },
      { ano: 2024, valor: 186900 }
    ]
  },
  {
    id: "tcross-highline-2025",
    marca: "Volkswagen",
    modelo: "T-Cross Highline 250 TSI 1.4 Flex",
    ano: 2025,
    codigoFipe: "005510-7",
    fipeAtual: 167500,
    motor: "1.4 16V TSI Total Flex (EA211)",
    potenciaCv: 150,
    torqueKgfm: 25.5,
    cambio: "Automático 6 marchas (AQ250)",
    zeroACem: 8.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 154900 },
      { ano: 2024, valor: 161200 },
      { ano: 2025, valor: 167500 }
    ]
  },
  {
    id: "nivus-highline-2024",
    marca: "Volkswagen",
    modelo: "Nivus Highline 200 TSI 1.0 Flex",
    ano: 2024,
    codigoFipe: "005525-5",
    fipeAtual: 138400,
    motor: "1.0 12V TSI Total Flex",
    potenciaCv: 128,
    torqueKgfm: 20.4,
    cambio: "Automático 6 marchas",
    zeroACem: 10.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 125800 },
      { ano: 2023, valor: 132100 },
      { ano: 2024, valor: 138400 }
    ]
  },
  {
    id: "creta-ultimate-2025",
    marca: "Hyundai",
    modelo: "Creta Ultimate 1.6 TGDI",
    ano: 2025,
    codigoFipe: "015249-8",
    fipeAtual: 184900,
    motor: "1.6 16V Turbo GDI Gasolina",
    potenciaCv: 193,
    torqueKgfm: 27.0,
    cambio: "Automatizado dupla embreagem 7 marchas (DCT)",
    zeroACem: 7.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 178500 },
      { ano: 2025, valor: 184900 }
    ]
  },
  {
    id: "tracker-premier-2024",
    marca: "Chevrolet",
    modelo: "Tracker Premier 1.2 Turbo Flex",
    ano: 2024,
    codigoFipe: "004525-0",
    fipeAtual: 151200,
    motor: "1.2 12V Turbo Flex (CSS Prime)",
    potenciaCv: 133,
    torqueKgfm: 21.4,
    cambio: "Automático 6 marchas",
    zeroACem: 9.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 139000 },
      { ano: 2023, valor: 145100 },
      { ano: 2024, valor: 151200 }
    ]
  },
  {
    id: "fastback-abarth-2025",
    marca: "Fiat",
    modelo: "Fastback Abarth 1.3 Turbo 270 Flex",
    ano: 2025,
    codigoFipe: "001564-4",
    fipeAtual: 159900,
    motor: "1.3 16V GSE Turbo Flex (T270)",
    potenciaCv: 185,
    torqueKgfm: 27.5,
    cambio: "Automático 6 marchas",
    zeroACem: 7.6,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 153800 },
      { ano: 2025, valor: 159900 }
    ]
  },
  {
    id: "pulse-abarth-2024",
    marca: "Fiat",
    modelo: "Pulse Abarth 1.3 Turbo 270 Flex",
    ano: 2024,
    codigoFipe: "001557-1",
    fipeAtual: 142300,
    motor: "1.3 16V GSE Turbo Flex (T270)",
    potenciaCv: 185,
    torqueKgfm: 27.5,
    cambio: "Automático 6 marchas",
    zeroACem: 7.6,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 136900 },
      { ano: 2024, valor: 142300 }
    ]
  },
  {
    id: "sw4-diamond-2025",
    marca: "Toyota",
    modelo: "Hilux SW4 Diamond 2.8 TDI 4x4 7L",
    ano: 2025,
    codigoFipe: "002175-0",
    fipeAtual: 412500,
    motor: "2.8 16V Turbo Diesel",
    potenciaCv: 204,
    torqueKgfm: 50.9,
    cambio: "Automático 6 marchas",
    zeroACem: 11.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 384000 },
      { ano: 2024, valor: 398200 },
      { ano: 2025, valor: 412500 }
    ]
  },
  {
    id: "corolla-altis-premium-2024",
    marca: "Toyota",
    modelo: "Corolla Altis Premium 2.0 Dynamic Force",
    ano: 2024,
    codigoFipe: "002112-1",
    fipeAtual: 171800,
    motor: "2.0 16V VVT-iE Dual Flex",
    potenciaCv: 175,
    torqueKgfm: 21.3,
    cambio: "Automático Direct Shift CVT (10 marchas)",
    zeroACem: 9.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 158000 },
      { ano: 2023, valor: 164900 },
      { ano: 2024, valor: 171800 }
    ]
  },
  {
    id: "civic-touring-2021",
    marca: "Honda",
    modelo: "Civic Touring 1.5 16V Turbo",
    ano: 2021,
    codigoFipe: "014094-5",
    fipeAtual: 148500,
    motor: "1.5 16V VTEC Turbo Gasolina",
    potenciaCv: 173,
    torqueKgfm: 22.4,
    cambio: "Automático CVT (7 marchas simuladas)",
    zeroACem: 8.6,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 159000 },
      { ano: 2023, valor: 152400 },
      { ano: 2024, valor: 148500 }
    ]
  },
   {
    id: "civic-type-r-2024",
    marca: "Honda",
    modelo: "Civic Type R 2.0 VTEC Turbo",
    ano: 2024,
    codigoFipe: "014112-7",
    fipeAtual: 419000,
    motor: "2.0 16V DOHC VTEC Turbo (K20C1)",
    potenciaCv: 297,
    torqueKgfm: 42.8,
    cambio: "Manual 6 marchas",
    zeroACem: 5.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 429900 },
      { ano: 2024, valor: 419000 }
    ]
  },
{
id: "jetta-gli-2024",
marca: "Volkswagen",
modelo: "Jetta GLI 350 TSI 2.0 Turbo",
ano: 2024,
codigoFipe: "005517-4",
fipeAtual: 232400,
motor: "2.0 16V TSI Gasolina (EA888)",
potenciaCv: 231,
torqueKgfm: 35.7,
cambio: "Automatizado DSG 7 marchas",
zeroACem: 6.7,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2022, valor: 215000 },
{ ano: 2023, valor: 223800 },
{ ano: 2024, valor: 232400 }
]
},
{
id: "virtus-exclusive-2024",
marca: "Volkswagen",
modelo: "Virtus Exclusive 250 TSI 1.4 Flex",
ano: 2024,
codigoFipe: "005543-3",
fipeAtual: 141200,
motor: "1.4 16V TSI Total Flex",
potenciaCv: 150,
torqueKgfm: 25.5,
cambio: "Automático 6 marchas",
zeroACem: 8.5,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2023, valor: 136500 },
{ ano: 2024, valor: 141200 }
]
},
{
id: "cruze-sport6-rs-2023",
marca: "Chevrolet",
modelo: "Cruze Sport6 RS 1.4 Turbo Flex",
ano: 2023,
codigoFipe: "004535-7",
fipeAtual: 134800,
motor: "1.4 16V Ecotec Turbo Flex",
potenciaCv: 153,
torqueKgfm: 24.5,
cambio: "Automático 6 marchas",
zeroACem: 9.0,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2022, valor: 144000 },
{ ano: 2023, valor: 134800 }
]
},
{
id: "sentra-exclusive-2024",
marca: "Nissan",
modelo: "Sentra Exclusive 2.0 16V",
ano: 2024,
codigoFipe: "023188-6",
fipeAtual: 162900,
motor: "2.0 16V Injeção Direta Gasolina",
potenciaCv: 151,
torqueKgfm: 20.0,
cambio: "Automático Xtronic CVT (8 marchas simuladas)",
zeroACem: 9.4,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2023, valor: 156400 },
{ ano: 2024, valor: 162900 }
]
},
  {
    id: "onix-premier-2024",
    marca: "Chevrolet",
    modelo: "Onix Premier 1.0 Turbo Flex",
    ano: 2024,
    codigoFipe: "004513-6",
    fipeAtual: 111400,
    motor: "1.0 12V CSS Prime Turbo Flex",
    potenciaCv: 116,
    torqueKgfm: 16.8,
    cambio: "Automático 6 marchas",
    zeroACem: 10.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 101200 },
      { ano: 2023, valor: 106300 },
      { ano: 2024, valor: 111400 }
    ]
  },
  {
    id: "polo-gts-2024",
    marca: "Volkswagen",
    modelo: "Polo GTS 250 TSI 1.4 Flex",
    ano: 2024,
    codigoFipe: "005521-2",
    fipeAtual: 146800,
    motor: "1.4 16V TSI Total Flex",
    potenciaCv: 150,
    torqueKgfm: 25.5,
    cambio: "Automático 6 marchas",
    zeroACem: 8.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 134500 },
      { ano: 2023, valor: 140600 },
      { ano: 2024, valor: 146800 }
    ]
  },
  {
    id: "hb20-platinum-plus-2024",
    marca: "Hyundai",
    modelo: "HB20 Platinum Plus 1.0 TGDI Flex",
    ano: 2024,
    codigoFipe: "015208-0",
    fipeAtual: 114900,
    motor: "1.0 12V Kappa Turbo GDI Flex",
    potenciaCv: 120,
    torqueKgfm: 17.5,
    cambio: "Automático 6 marchas",
    zeroACem: 10.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 104000 },
      { ano: 2023, valor: 109400 },
      { ano: 2024, valor: 114900 }
    ]
  },
  {
    id: "208-gt-turbo-2025",
    marca: "Peugeot",
    modelo: "208 GT 1.0 Turbo 200 Flex",
    ano: 2025,
    codigoFipe: "024274-8",
    fipeAtual: 119900,
    motor: "1.0 12V GSE Turbo Flex (T200)",
    potenciaCv: 130,
    torqueKgfm: 20.4,
    cambio: "Automático CVT (7 marchas simuladas)",
    zeroACem: 9.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 114500 },
      { ano: 2025, valor: 119900 }
    ]
  },
  {
    id: "argo-trekking-2024",
    marca: "Fiat",
    modelo: "Argo Trekking 1.3 Firefly Flex",
    ano: 2024,
    codigoFipe: "001519-9",
    fipeAtual: 92400,
    motor: "1.3 8V Firefly Flex",
    potenciaCv: 107,
    torqueKgfm: 13.7,
    cambio: "Automático CVT (7 marchas simuladas)",
    zeroACem: 11.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 84500 },
      { ano: 2023, valor: 88400 },
      { ano: 2024, valor: 92400 }
    ]
  },
  {
    id: "kwid-intense-2024",
    marca: "Renault",
    modelo: "Kwid Intense 1.0 SCe Flex",
    ano: 2024,
    codigoFipe: "025267-0",
    fipeAtual: 68900,
    motor: "1.0 12V SCe Flex (3 cilindros)",
    potenciaCv: 71,
    torqueKgfm: 10.0,
    cambio: "Manual 5 marchas",
    zeroACem: 13.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 62100 },
      { ano: 2023, valor: 65500 },
      { ano: 2024, valor: 68900 }
    ]
  },
  {
    id: "mobi-trekking-2024",
    marca: "Fiat",
    modelo: "Mobi Trekking 1.0 Fire Flex",
    ano: 2024,
    codigoFipe: "001536-9",
    fipeAtual: 69500,
    motor: "1.0 8V Fire EVO Flex",
    potenciaCv: 74,
    torqueKgfm: 9.7,
    cambio: "Manual 5 marchas",
    zeroACem: 14.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 63200 },
      { ano: 2023, valor: 66300 },
      { ano: 2024, valor: 69500 }
    ]
  },
  {
    id: "kardian-premiere-2025",
    marca: "Renault",
    modelo: "Kardian Première Edition 1.0 TCe",
    ano: 2025,
    codigoFipe: "025331-6",
    fipeAtual: 134900,
    motor: "1.0 12V TCe Turbo Flex",
    potenciaCv: 125,
    torqueKgfm: 22.4,
    cambio: "Automatizado dupla embreagem 6 marchas (EDC)",
    zeroACem: 9.9,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 129900 },
      { ano: 2025, valor: 134900 }
    ]
  },
  {
    id: "byd-dolphin-gs-2024",
    marca: "BYD",
    modelo: "Dolphin GS 180EV Elétrico",
    ano: 2024,
    codigoFipe: "095007-6",
    fipeAtual: 144800,
    motor: "Elétrico Dianteiro (Bateria Blade 44,9 kWh)",
    potenciaCv: 95,
    torqueKgfm: 18.3,
    cambio: "Automático 1 marcha (Redutor)",
    zeroACem: 10.9,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 149800 },
      { ano: 2024, valor: 144800 }
    ]
  },
  {
    id: "byd-seal-awd-2024",
    marca: "BYD",
    modelo: "Seal AWD 530cv Elétrico",
    ano: 2024,
    codigoFipe: "095008-4",
    fipeAtual: 279900,
    motor: "Dois Motores Elétricos AWD (Bateria 82,5 kWh)",
    potenciaCv: 531,
    torqueKgfm: 68.3,
    cambio: "Automático 1 marcha",
    zeroACem: 3.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 296800 },
      { ano: 2024, valor: 279900 }
    ]
  },
  {
    id: "gwm-haval-h6-gt-2024",
    marca: "GWM",
    modelo: "Haval H6 GT PHEV AWD",
    ano: 2024,
    codigoFipe: "096003-9",
    fipeAtual: 294000,
    motor: "1.5 Turbo + 2 Motores Elétricos (Híbrido Plug-in)",
    potenciaCv: 393,
    torqueKgfm: 77.7,
    cambio: "Automático DHT 2 marchas",
    zeroACem: 4.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 315000 },
      { ano: 2024, valor: 294000 }
    ]
  },
  {
    id: "bmw-320i-msport-2024",
    marca: "BMW",
    modelo: "320i M Sport 2.0 Turbo ActiveFlex",
    ano: 2024,
    codigoFipe: "009213-4",
    fipeAtual: 334900,
    motor: "2.0 16V TwinPower Turbo Flex (B48)",
    potenciaCv: 184,
    torqueKgfm: 30.6,
    cambio: "Automático 8 marchas (ZF Steptronic)",
    zeroACem: 7.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 305000 },
      { ano: 2023, valor: 319800 },
      { ano: 2024, valor: 334900 }
    ]
  },
  {
    id: "audi-a3-sedan-sline-2024",
    marca: "Audi",
    modelo: "A3 Sedan Performance Black 2.0 TFSI",
    ano: 2024,
    codigoFipe: "008275-9",
    fipeAtual: 279900,
    motor: "2.0 16V TFSI + Sistema Híbrido Leve 48V",
    potenciaCv: 204,
    torqueKgfm: 32.6,
    cambio: "Automatizado S tronic 7 marchas",
    zeroACem: 7.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 256000 },
      { ano: 2023, valor: 268000 },
      { ano: 2024, valor: 279900 }
    ]
  },
  {
    id: "mercedes-c300-amg-2024",
    marca: "Mercedes-Benz",
    modelo: "C 300 AMG Line 2.0 Turbo Híbrido",
    ano: 2024,
    codigoFipe: "021469-8",
    fipeAtual: 418500,
    motor: "2.0 16V Turbo + EQ Boost 48V",
    potenciaCv: 258,
    torqueKgfm: 40.8,
    cambio: "Automático 9G-TRONIC 9 marchas",
    zeroACem: 6.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 389000 },
      { ano: 2023, valor: 403500 },
      { ano: 2024, valor: 418500 }
    ]
  },
  {
    id: "mustang-gt-performance-2024",
    marca: "Ford",
    modelo: "Mustang GT Performance 5.0 V8",
    ano: 2024,
    codigoFipe: "003500-9",
    fipeAtual: 529000,
    motor: "5.0 32V V8 Coyote Aspirado",
    potenciaCv: 488,
    torqueKgfm: 57.5,
    cambio: "Automático 10 marchas",
    zeroACem: 4.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 515000 },
      { ano: 2024, valor: 529000 }
    ]
  },
  {
    id: "camaro-ss-v8-2023",
    marca: "Chevrolet",
    modelo: "Camaro SS 6.2 V8",
    ano: 2023,
    codigoFipe: "004372-9",
    fipeAtual: 498000,
    motor: "6.2 16V V8 LT1 Aspirado",
    potenciaCv: 461,
    torqueKgfm: 62.9,
    cambio: "Automático 10 marchas",
    zeroACem: 4.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 482000 },
      { ano: 2023, valor: 498000 }
    ]
  },
  {
    id: "porsche-911-carrera-gts-2024",
    marca: "Porsche",
    modelo: "911 Carrera GTS 3.0 Boxer Biturbo",
    ano: 2024,
    codigoFipe: "035139-3",
    fipeAtual: 1185000,
    motor: "3.0 24V 6 cilindros Boxer Biturbo",
    potenciaCv: 480,
    torqueKgfm: 58.1,
    cambio: "Automatizado PDK 8 marchas",
    zeroACem: 3.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 1090000 },
      { ano: 2023, valor: 1138000 },
      { ano: 2024, valor: 1185000 }
    ]
  },
  {
    id: "golf-gti-mk7-2019",
    marca: "Volkswagen",
    modelo: "Golf GTI 2.0 TSI 350",
    ano: 2019,
    codigoFipe: "005403-8",
    fipeAtual: 168900,
    motor: "2.0 16V TSI Gasolina (EA888)",
    potenciaCv: 230,
    torqueKgfm: 35.7,
    cambio: "Automatizado DSG 6 marchas (DQ250)",
    zeroACem: 7.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 154000 },
      { ano: 2023, valor: 162500 },
      { ano: 2024, valor: 168900 }
    ]
  },
  {
    id: "lancer-evo-x-2015",
    marca: "Mitsubishi",
    modelo: "Lancer Evolution X 2.0 Turbo AWD",
    ano: 2015,
    codigoFipe: "022106-6",
    fipeAtual: 215000,
    motor: "2.0 16V MIVEC Turbo (4B11T)",
    potenciaCv: 295,
    torqueKgfm: 37.3,
    cambio: "Automatizado dupla embreagem TC-SST 6 marchas",
    zeroACem: 5.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 185000 },
      { ano: 2023, valor: 202000 },
      { ano: 2024, valor: 215000 }
    ]
  },
  {
    id: "subaru-wrx-sti-2018",
    marca: "Subaru",
    modelo: "WRX STI 2.5 Turbo AWD",
    ano: 2018,
    codigoFipe: "027067-9",
    fipeAtual: 248000,
    motor: "2.5 16V Boxer Turbo (EJ25)",
    potenciaCv: 310,
    torqueKgfm: 40.7,
    cambio: "Manual 6 marchas",
    zeroACem: 5.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 218000 },
      { ano: 2023, valor: 234500 },
      { ano: 2024, valor: 248000 }
    ]
  },
  {
    id: "gol-gti-2000-1994",
    marca: "Volkswagen",
    modelo: "Gol GTi 2000 2.0 8V (Quadrado)",
    ano: 1994,
    codigoFipe: "005034-2",
    fipeAtual: 89500,
    motor: "2.0 8V AP Injeção Eletrônica (LE-Jetronic)",
    potenciaCv: 120,
    torqueKgfm: 18.0,
cambio: "Manual 5 marchas",
zeroACem: 9.8,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 68000 },
{ ano: 2023, valor: 79000 },
{ ano: 2024, valor: 89500 }
]
},
{
id: "opala-diplomata-4100-1992",
marca: "Chevrolet",
modelo: "Opala Diplomata SE 4.1 6 Cilindros",
ano: 1992,
codigoFipe: "004051-7",
fipeAtual: 78400,
motor: "4.1 12V 6 cilindros em linha (250-S)",
potenciaCv: 141,
torqueKgfm: 32.8,
cambio: "Manual 5 marchas",
zeroACem: 10.4,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 59000 },
{ ano: 2023, valor: 68500 },
{ ano: 2024, valor: 78400 }
]
},
{
id: "omega-cd-41-1998",
marca: "Chevrolet",
modelo: "Omega CD 4.1 SFI 6 Cilindros",
ano: 1998,
codigoFipe: "004056-8",
fipeAtual: 64900,
motor: "4.1 12V 6 cilindros em linha Injeção Multiponto",
potenciaCv: 168,
torqueKgfm: 29.1,
cambio: "Automático 4 marchas",
zeroACem: 9.6,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 48000 },
{ ano: 2023, valor: 56200 },
{ ano: 2024, valor: 64900 }
]
},
{
id: "uno-turbo-ie-1995",
marca: "Fiat",
modelo: "Uno Turbo i.e. 1.4 8V",
ano: 1995,
codigoFipe: "001053-7",
fipeAtual: 76200,
motor: "1.4 8V Turbo Garrett T2",
potenciaCv: 118,
torqueKgfm: 17.5,
cambio: "Manual 5 marchas",
zeroACem: 9.2,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 58500 },
{ ano: 2023, valor: 67000 },
{ ano: 2024, valor: 76200 }
]
},
{
id: "civic-si-k20-2008",
marca: "Honda",
modelo: "Civic Si 2.0 16V i-VTEC",
ano: 2008,
codigoFipe: "014054-6",
fipeAtual: 84900,
motor: "2.0 16V DOHC i-VTEC (K20Z3)",
potenciaCv: 192,
torqueKgfm: 19.2,
cambio: "Manual 6 marchas (Diferencial LSD)",
zeroACem: 7.9,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 69000 },
{ ano: 2023, valor: 77500 },
{ ano: 2024, valor: 84900 }
]
},
 {
    id: "saveiro-cross-g6-2016",
    marca: "Volkswagen",
    modelo: "Saveiro Cross 1.6 16V MSI CD",
    ano: 2016,
    codigoFipe: "005412-7",
    fipeAtual: 68900,
    motor: "1.6 16V MSI Total Flex (EA211)",
    potenciaCv: 120,
    torqueKgfm: 16.8,
    cambio: "Manual 5 marchas",
    zeroACem: 10.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 62500 },
      { ano: 2023, valor: 65800 },
      { ano: 2024, valor: 68900 }
    ]
  },
  {
    id: "montana-premier-2024",
    marca: "Chevrolet",
    modelo: "Montana Premier 1.2 Turbo Flex",
    ano: 2024,
    codigoFipe: "004540-3",
    fipeAtual: 141500,
    motor: "1.2 12V CSS Prime Turbo Flex",
    potenciaCv: 133,
    torqueKgfm: 21.4,
    cambio: "Automático 6 marchas",
    zeroACem: 10.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 136000 },
      { ano: 2024, valor: 141500 }
    ]
  },
  {
    id: "oroch-outsider-2024",
    marca: "Renault",
    modelo: "Duster Oroch Outsider 1.3 TCe Flex",
    ano: 2024,
    codigoFipe: "025311-1",
    fipeAtual: 137800,
    motor: "1.3 16V TCe Turbo Flex",
    potenciaCv: 170,
    torqueKgfm: 27.5,
    cambio: "Automático CVT (8 marchas simuladas)",
    zeroACem: 9.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 131900 },
      { ano: 2024, valor: 137800 }
    ]
  },
  {
    id: "l200-triton-sport-hpe-s-2024",
    marca: "Mitsubishi",
    modelo: "L200 Triton Sport HPE-S 2.4 Diesel 4x4",
    ano: 2024,
    codigoFipe: "022164-3",
    fipeAtual: 264900,
    motor: "2.4 16V MIVEC Turbo Diesel",
    potenciaCv: 190,
    torqueKgfm: 43.9,
    cambio: "Automático 6 marchas",
    zeroACem: 10.4,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 242000 },
      { ano: 2023, valor: 253400 },
      { ano: 2024, valor: 264900 }
    ]
  },
  {
    id: "frontier-pro4x-2024",
    marca: "Nissan",
    modelo: "Frontier PRO-4X 2.3 Bi-Turbo Diesel 4x4",
    ano: 2024,
    codigoFipe: "023180-0",
    fipeAtual: 259500,
    motor: "2.3 16V Bi-Turbo Diesel",
    potenciaCv: 190,
    torqueKgfm: 45.9,
    cambio: "Automático 7 marchas",
    zeroACem: 11.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 238000 },
      { ano: 2023, valor: 248900 },
      { ano: 2024, valor: 259500 }
    ]
  },
  {
    id: "troller-t4-tx4-2021",
    marca: "Troller",
    modelo: "T4 TX4 3.2 Turbo Diesel 4x4",
    ano: 2021,
    codigoFipe: "056015-4",
    fipeAtual: 254000,
    motor: "3.2 20V Duratorq 5 Cilindros Turbo Diesel",
    potenciaCv: 200,
    torqueKgfm: 47.9,
    cambio: "Automático 6 marchas",
    zeroACem: 12.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 215000 },
      { ano: 2023, valor: 238000 },
      { ano: 2024, valor: 254000 }
    ]
  },
  {
    id: "jimny-sierra-4style-2024",
    marca: "Suzuki",
    modelo: "Jimny Sierra 4Style 1.5 4x4",
    ano: 2024,
    codigoFipe: "028078-0",
    fipeAtual: 162900,
    motor: "1.5 16V VVT Gasolina (K15B)",
    potenciaCv: 108,
    torqueKgfm: 14.1,
    cambio: "Automático 4 marchas (Reduzida 4L)",
    zeroACem: 12.6,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 148000 },
      { ano: 2023, valor: 155400 },
      { ano: 2024, valor: 162900 }
    ]
  },
  {
    id: "renegade-trailhawk-2024",
    marca: "Jeep",
    modelo: "Renegade Trailhawk 1.3 T270 4x4",
    ano: 2024,
    codigoFipe: "017087-9",
    fipeAtual: 158400,
    motor: "1.3 16V GSE Turbo Flex (T270)",
    potenciaCv: 185,
    torqueKgfm: 27.5,
    cambio: "Automático 9 marchas",
    zeroACem: 9.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 145000 },
      { ano: 2023, valor: 151800 },
      { ano: 2024, valor: 158400 }
    ]
  },
  {
    id: "duster-iconic-13-2024",
    marca: "Renault",
    modelo: "Duster Iconic 1.3 TCe Turbo Flex",
    ano: 2024,
    codigoFipe: "025310-3",
    fipeAtual: 136900,
    motor: "1.3 16V TCe Turbo Flex",
    potenciaCv: 170,
    torqueKgfm: 27.5,
    cambio: "Automático CVT (8 marchas simuladas)",
    zeroACem: 9.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 124500 },
      { ano: 2023, valor: 130800 },
      { ano: 2024, valor: 136900 }
    ]
  },
  {
    id: "kicks-exclusive-2024",
    marca: "Nissan",
    modelo: "Kicks Exclusive 1.6 16V Flex",
    ano: 2024,
    codigoFipe: "023143-6",
    fipeAtual: 134500,
    motor: "1.6 16V HR16DE Flex",
    potenciaCv: 113,
    torqueKgfm: 15.3,
    cambio: "Automático Xtronic CVT",
    zeroACem: 11.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 121000 },
      { ano: 2023, valor: 127800 },
      { ano: 2024, valor: 134500 }
    ]
  },
  {
    id: "tiggo-8-pro-hybrid-2024",
    marca: "CAOA Chery",
    modelo: "Tiggo 8 Pro Plug-in Hybrid 7L",
    ano: 2024,
    codigoFipe: "093009-1",
    fipeAtual: 239900,
    motor: "1.5 Turbo + 2 Motores Elétricos (PHEV)",
    potenciaCv: 317,
    torqueKgfm: 56.6,
    cambio: "Automático DHT 11 marchas simuladas",
    zeroACem: 7.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 254000 },
      { ano: 2024, valor: 239900 }
    ]
  },
  {
    id: "eclipse-cross-hpe-s-2024",
    marca: "Mitsubishi",
    modelo: "Eclipse Cross HPE-S S-AWC 1.5 Turbo",
    ano: 2024,
    codigoFipe: "022170-8",
    fipeAtual: 194800,
    motor: "1.5 16V MIVEC Turbo Gasolina",
    potenciaCv: 165,
    torqueKgfm: 25.5,
    cambio: "Automático CVT (8 marchas simuladas)",
    zeroACem: 11.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 179000 },
      { ano: 2023, valor: 186900 },
      { ano: 2024, valor: 194800 }
    ]
  },
  {
    id: "pajero-sport-legend-2024",
    marca: "Mitsubishi",
    modelo: "Pajero Sport Legend 2.4 Diesel 4x4 7L",
    ano: 2024,
    codigoFipe: "022195-3",
    fipeAtual: 389900,
    motor: "2.4 16V MIVEC Turbo Diesel",
    potenciaCv: 190,
    torqueKgfm: 43.9,
    cambio: "Automático 8 marchas",
    zeroACem: 12.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 374000 },
      { ano: 2024, valor: 389900 }
    ]
  },
  {
    id: "trailblazer-high-country-2025",
    marca: "Chevrolet",
    modelo: "Trailblazer High Country 2.8 TD 4x4 7L",
    ano: 2025,
    codigoFipe: "004545-4",
    fipeAtual: 368900,
    motor: "2.8 16V Turbo Diesel (Duramax)",
    potenciaCv: 207,
    torqueKgfm: 52.0,
    cambio: "Automático 8 marchas",
    zeroACem: 9.5,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 354000 },
      { ano: 2025, valor: 368900 }
    ]
  },
  {
    id: "fusion-titanium-awd-2019",
    marca: "Ford",
    modelo: "Fusion Titanium 2.0 EcoBoost AWD",
    ano: 2019,
    codigoFipe: "003377-4",
    fipeAtual: 124500,
    motor: "2.0 16V EcoBoost Turbo Gasolina",
    potenciaCv: 248,
    torqueKgfm: 38.0,
    cambio: "Automático 6 marchas",
    zeroACem: 7.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 112000 },
      { ano: 2023, valor: 118500 },
      { ano: 2024, valor: 124500 }
    ]
  },
  {
    id: "azera-v6-2015",
    marca: "Hyundai",
    modelo: "Azera 3.0 V6 24V",
    ano: 2015,
    codigoFipe: "015085-1",
    fipeAtual: 86900,
    motor: "3.0 24V V6 Lambda II Gasolina",
    potenciaCv: 250,
    torqueKgfm: 28.8,
    cambio: "Automático 6 marchas",
    zeroACem: 8.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 74000 },
      { ano: 2023, valor: 80500 },
      { ano: 2024, valor: 86900 }
    ]
  },
  {
    id: "accord-hybrid-2024",
    marca: "Honda",
    modelo: "Accord Advanced Hybrid 2.0 e:HEV",
    ano: 2024,
    codigoFipe: "014110-0",
    fipeAtual: 314900,
    motor: "2.0 16V Ciclo Atkinson + Motor Elétrico",
    potenciaCv: 207,
    torqueKgfm: 34.1,
    cambio: "Automático e-CVT",
    zeroACem: 8.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 302000 },
      { ano: 2024, valor: 314900 }
    ]
  },
  {
    id: "camry-xle-hybrid-2024",
    marca: "Toyota",
    modelo: "Camry XLE 2.5 Hybrid",
    ano: 2024,
    codigoFipe: "002210-1",
    fipeAtual: 328500,
    motor: "2.5 16V VVT-iE + Motor Elétrico",
    potenciaCv: 211,
    torqueKgfm: 22.5,
    cambio: "Automático Hybrid Transaxle CVT",
    zeroACem: 8.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 315000 },
      { ano: 2024, valor: 328500 }
    ]
  },
  {
    id: "passat-highline-2019",
    marca: "Volkswagen",
    modelo: "Passat Highline 2.0 TSI",
    ano: 2019,
    codigoFipe: "005445-3",
    fipeAtual: 149800,
    motor: "2.0 16V TSI Gasolina (EA888)",
    potenciaCv: 220,
    torqueKgfm: 35.7,
    cambio: "Automatizado DSG 6 marchas",
    zeroACem: 6.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 135000 },
      { ano: 2023, valor: 142500 },
      { ano: 2024, valor: 149800 }
    ]
  },
  {
    id: "up-tsi-pepper-2019",
    marca: "Volkswagen",
    modelo: "up! Pepper 1.0 TSI 170 Flex",
    ano: 2019,
    codigoFipe: "005478-0",
    fipeAtual: 68400,
    motor: "1.0 12V TSI Total Flex (EA211)",
    potenciaCv: 105,
    torqueKgfm: 16.8,
    cambio: "Manual 5 marchas",
    zeroACem: 9.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 58900 },
      { ano: 2023, valor: 63800 },
      { ano: 2024, valor: 68400 }
    ]
  },
  {
    id: "sandero-rs-2022",
    marca: "Renault",
    modelo: "Sandero R.S. 2.0 16V Racing Spirit",
    ano: 2022,
    codigoFipe: "025236-0",
    fipeAtual: 84900,
    motor: "2.0 16V F4R Flex",
    potenciaCv: 150,

marca: "Fiat",
modelo: "Punto T-Jet 1.4 16V Turbo",
ano: 2016,
codigoFipe: "001290-4",
fipeAtual: 64500,
motor: "1.4 16V Turbo Gasolina",
potenciaCv: 152,
torqueKgfm: 21.1,
cambio: "Manual 5 marchas",
zeroACem: 8.3,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 52000 },
{ ano: 2023, valor: 58400 },
{ ano: 2024, valor: 64500 }
]
},
{
id: "bravo-tjet-2016",
marca: "Fiat",
modelo: "Bravo T-Jet 1.4 16V Turbo",
ano: 2016,
codigoFipe: "001357-9",
fipeAtual: 63900,
motor: "1.4 16V Turbo Gasolina",
potenciaCv: 152,
torqueKgfm: 23.0,
cambio: "Manual 6 marchas",
zeroACem: 8.7,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 51500 },
{ ano: 2023, valor: 57800 },
{ ano: 2024, valor: 63900 }
]
},
{
id: "santana-gls-2000-1990",
marca: "Volkswagen",
modelo: "Santana GLS 2000 2.0 8V",
ano: 1990,
codigoFipe: "005060-1",
fipeAtual: 42500,
motor: "2.0 8V AP Carburador Brosol 2E",
potenciaCv: 112,
torqueKgfm: 17.3,
cambio: "Manual 5 marchas",
zeroACem: 10.6,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 31000 },
{ ano: 2023, valor: 36800 },
{ ano: 2024, valor: 42500 }
]
},
{
id: "marea-turbo-20-2005",
marca: "Fiat",
modelo: "Marea Turbo 2.0 20V 5 Cilindros",
ano: 2005,
codigoFipe: "001122-3",
fipeAtual: 54800,
motor: "2.0 20V 5 Cilindros Turbo Garrett TB28",
potenciaCv: 182,
torqueKgfm: 27.0,
cambio: "Manual 5 marchas",
zeroACem: 7.9,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 39000 },
{ ano: 2023, valor: 46900 },
{ ano: 2024, valor: 54800 }
]
},
    {
    id: "renegade-trailhawk-2024",
    marca: "Jeep",
    modelo: "Renegade Trailhawk 1.3 T270 4x4",
    ano: 2024,
    codigoFipe: "017087-9",
    fipeAtual: 158400,
    motor: "1.3 16V GSE Turbo Flex (T270)",
    potenciaCv: 185,
    torqueKgfm: 27.5,
    cambio: "Automático 9 marchas",
    zeroACem: 9.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 145000 },
      { ano: 2023, valor: 151800 },
      { ano: 2024, valor: 158400 }
    ]
  },
  {
    id: "duster-iconic-13-2024",
    marca: "Renault",
    modelo: "Duster Iconic 1.3 TCe Turbo Flex",
    ano: 2024,
    codigoFipe: "025310-3",
    fipeAtual: 136900,
    motor: "1.3 16V TCe Turbo Flex",
    potenciaCv: 170,
    torqueKgfm: 27.5,
    cambio: "Automático CVT (8 marchas simuladas)",
    zeroACem: 9.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 124500 },
      { ano: 2023, valor: 130800 },
      { ano: 2024, valor: 136900 }
    ]
  },
  {
    id: "kicks-exclusive-2024",
    marca: "Nissan",
    modelo: "Kicks Exclusive 1.6 16V Flex",
    ano: 2024,
    codigoFipe: "023143-6",
    fipeAtual: 134500,
    motor: "1.6 16V HR16DE Flex",
    potenciaCv: 113,
    torqueKgfm: 15.3,
    cambio: "Automático Xtronic CVT",
    zeroACem: 11.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 121000 },
      { ano: 2023, valor: 127800 },
      { ano: 2024, valor: 134500 }
    ]
  },
  {
    id: "tiggo-8-pro-hybrid-2024",
    marca: "CAOA Chery",
    modelo: "Tiggo 8 Pro Plug-in Hybrid 7L",
    ano: 2024,
    codigoFipe: "093009-1",
    fipeAtual: 239900,
    motor: "1.5 Turbo + 2 Motores Elétricos (PHEV)",
    potenciaCv: 317,
    torqueKgfm: 56.6,
    cambio: "Automático DHT 11 marchas simuladas",
    zeroACem: 7.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 254000 },
      { ano: 2024, valor: 239900 }
    ]
  },
  {
    id: "eclipse-cross-hpe-s-2024",
    marca: "Mitsubishi",
    modelo: "Eclipse Cross HPE-S S-AWC 1.5 Turbo",
    ano: 2024,
    codigoFipe: "022170-8",
    fipeAtual: 194800,
    motor: "1.5 16V MIVEC Turbo Gasolina",
    potenciaCv: 165,
    torqueKgfm: 25.5,
    cambio: "Automático CVT (8 marchas simuladas)",
    zeroACem: 11.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 179000 },
      { ano: 2023, valor: 186900 },
      { ano: 2024, valor: 194800 }
    ]
  },
  {
    id: "pajero-sport-legend-2024",
    marca: "Mitsubishi",
    modelo: "Pajero Sport Legend 2.4 Diesel 4x4 7L",
    ano: 2024,
    codigoFipe: "022195-3",
    fipeAtual: 389900,
    motor: "2.4 16V MIVEC Turbo Diesel",
    potenciaCv: 190,
    torqueKgfm: 43.9,
    cambio: "Automático 8 marchas",
    zeroACem: 12.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 374000 },
      { ano: 2024, valor: 389900 }
    ]
  },
  {
    id: "trailblazer-high-country-2025",
    marca: "Chevrolet",
    modelo: "Trailblazer High Country 2.8 TD 4x4 7L",
    ano: 2025,
    codigoFipe: "004545-4",
    fipeAtual: 368900,
    motor: "2.8 16V Turbo Diesel (Duramax)",
    potenciaCv: 207,
    torqueKgfm: 52.0,
    cambio: "Automático 8 marchas",
    zeroACem: 9.5,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2024, valor: 354000 },
      { ano: 2025, valor: 368900 }
    ]
  },
  {
    id: "fusion-titanium-awd-2019",
    marca: "Ford",
    modelo: "Fusion Titanium 2.0 EcoBoost AWD",
    ano: 2019,
    codigoFipe: "003377-4",
    fipeAtual: 124500,
    motor: "2.0 16V EcoBoost Turbo Gasolina",
    potenciaCv: 248,
    torqueKgfm: 38.0,
    cambio: "Automático 6 marchas",
    zeroACem: 7.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 112000 },
      { ano: 2023, valor: 118500 },
      { ano: 2024, valor: 124500 }
    ]
  },
  {
    id: "azera-v6-2015",
    marca: "Hyundai",
    modelo: "Azera 3.0 V6 24V",
    ano: 2015,
    codigoFipe: "015085-1",
    fipeAtual: 86900,
    motor: "3.0 24V V6 Lambda II Gasolina",
    potenciaCv: 250,
    torqueKgfm: 28.8,
    cambio: "Automático 6 marchas",
    zeroACem: 8.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 74000 },
      { ano: 2023, valor: 80500 },
      { ano: 2024, valor: 86900 }
    ]
  },
  {
    id: "accord-hybrid-2024",
    marca: "Honda",
    modelo: "Accord Advanced Hybrid 2.0 e:HEV",
    ano: 2024,
    codigoFipe: "014110-0",
    fipeAtual: 314900,
    motor: "2.0 16V Ciclo Atkinson + Motor Elétrico",
    potenciaCv: 207,
    torqueKgfm: 34.1,
    cambio: "Automático e-CVT",
    zeroACem: 8.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 302000 },
      { ano: 2024, valor: 314900 }
    ]
  },
  {
    id: "camry-xle-hybrid-2024",
    marca: "Toyota",
    modelo: "Camry XLE 2.5 Hybrid",
    ano: 2024,
    codigoFipe: "002210-1",
    fipeAtual: 328500,
    motor: "2.5 16V VVT-iE + Motor Elétrico",
    potenciaCv: 211,
    torqueKgfm: 22.5,
    cambio: "Automático Hybrid Transaxle CVT",
    zeroACem: 8.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 315000 },
      { ano: 2024, valor: 328500 }
    ]
  },
  {
    id: "passat-highline-2019",
    marca: "Volkswagen",
    modelo: "Passat Highline 2.0 TSI",
    ano: 2019,
    codigoFipe: "005445-3",
    fipeAtual: 149800,
    motor: "2.0 16V TSI Gasolina (EA888)",
    potenciaCv: 220,
    torqueKgfm: 35.7,
    cambio: "Automatizado DSG 6 marchas",
    zeroACem: 6.8,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 135000 },
      { ano: 2023, valor: 142500 },
      { ano: 2024, valor: 149800 }
    ]
  },
  {
    id: "up-tsi-pepper-2019",
    marca: "Volkswagen",
    modelo: "up! Pepper 1.0 TSI 170 Flex",
    ano: 2019,
    codigoFipe: "005478-0",
    fipeAtual: 68400,
    motor: "1.0 12V TSI Total Flex (EA211)",
    potenciaCv: 105,
    torqueKgfm: 16.8,
    cambio: "Manual 5 marchas",
    zeroACem: 9.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 58900 },
      { ano: 2023, valor: 63800 },
      { ano: 2024, valor: 68400 }
    ]
  },
  {
    id: "sandero-rs-2022",
    marca: "Renault",
    modelo: "Sandero R.S. 2.0 16V Racing Spirit",
    ano: 2022,
    codigoFipe: "025236-0",
    fipeAtual: 84900,
    motor: "2.0 16V F4R Flex",
    potenciaCv: 150,
    torqueKgfm: 20.9,
    cambio: "Manual 6 marchas (Relação curta)",
    zeroACem: 8.0,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 78500 },
      { ano: 2023, valor: 81700 },
      { ano: 2024, valor: 84900 }
    ]
  },
  {
    id: "punto-tjet-2016",
    marca: "Fiat",
    modelo: "Punto T-Jet 1.4 16V Turbo",
    ano: 2016,
    codigoFipe: "001290-4",
    fipeAtual: 64500,
    motor: "1.4 16V Turbo Gasolina",
    potenciaCv: 152,
    torqueKgfm: 21.1,
    cambio: "Manual 5 marchas",
    zeroACem: 8.3,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 52000 },
      { ano: 2023, valor: 58400 },
      { ano: 2024, valor: 64500 }
    ]
  },
  {
    id: "bravo-tjet-2016",
    marca: "Fiat",
    modelo: "Bravo T-Jet 1.4 16V Turbo",
    ano: 2016,
    codigoFipe: "001357-9",
    fipeAtual: 63900,
    motor: "1.4 16V Turbo Gasolina",
    potenciaCv: 152,
    torqueKgfm: 23.0,
    cambio: "Manual 6 marchas",
    zeroACem: 8.7,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 51500 },
      { ano: 2023, valor: 57800 },
      { ano: 2024, valor: 63900 }
    ]
  },
  {
    id: "santana-gls-2000-1990",
    marca: "Volkswagen",
    modelo: "Santana GLS 2000 2.0 8V",
    ano: 1990,
    codigoFipe: "005060-1",
    fipeAtual: 42500,
    motor: "2.0 8V AP Carburador Brosol 2E",
    potenciaCv: 112,
    torqueKgfm: 17.3,
    cambio: "Manual 5 marchas",
    zeroACem: 10.6,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 31000 },
      { ano: 2023, valor: 36800 },
      { ano: 2024, valor: 42500 }
    ]
  },
  {
    id: "marea-turbo-20-2005",
    marca: "Fiat",
    modelo: "Marea Turbo 2.0 20V 5 Cilindros",
    ano: 2005,
    codigoFipe: "001122-3",
    fipeAtual: 54800,
    motor: "2.0 20V 5 Cilindros Turbo Garrett TB28",
    potenciaCv: 182,
    torqueKgfm: 27.0,
    cambio: "Manual 5 marchas",
    zeroACem: 7.9,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2021, valor: 39000 },
      { ano: 2023, valor: 46900 },
      { ano: 2024, valor: 54800 }
    ]
  },
  {
    id: "maverick-lariat-2024",
    marca: "Ford",
    modelo: "Maverick Lariat FX4 2.0 EcoBoost AWD",
    ano: 2024,
    codigoFipe: "003486-0",
    fipeAtual: 214900,
    motor: "2.0 16V EcoBoost Turbo Gasolina",
    potenciaCv: 253,
    torqueKgfm: 38.7,
    cambio: "Automático 8 marchas",
    zeroACem: 7.2,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2022, valor: 229900 },
      { ano: 2023, valor: 221500 },
      { ano: 2024, valor: 214900 }
    ]
  },
  {
    id: "f150-lariat-v8-2024",
    marca: "Ford",
    modelo: "F-150 Lariat 5.0 V8 Coyote 4x4",
    ano: 2024,
    codigoFipe: "003493-2",
    fipeAtual: 479900,
    motor: "5.0 32V V8 Coyote Gasolina",
    potenciaCv: 405,
    torqueKgfm: 56.7,
    cambio: "Automático 10 marchas",
    zeroACem: 7.1,
    fotos: { exterior: "", interior: "" },
    historicoFipe: [
      { ano: 2023, valor: 465000 },
      { ano: 2024, valor: 479900 }
    ]
  },
  {
    id: "ram-1500-rebel-v8-2024",
    marca: "RAM",
    modelo: "1500 Rebel 5.7 V8 HEMI 4x4",
    ano: 2024,
    codigoFipe: "083010-0",
    fipeAtual: 468500,
    motor: "5.7 16V V8 HEMI + Sistema eTorque 48V",
    potenciaCv: 400,
    torqueKgfm: 56.7,
    cambio: "Automático 8 marchas (TorqueFlite)",
zeroACem: 8.2,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 49500 },
{ ano: 2023, valor: 59000 },
{ ano: 2024, valor: 68500 }
]
},
{
id: "vectra-gsi-20-16v-1994",
marca: "Chevrolet",
modelo: "Vectra GSi 2.0 16V (C20XE)",
ano: 1994,
codigoFipe: "004073-8",
fipeAtual: 71900,
motor: "2.0 16V DOHC Gasolina (C20XE)",
potenciaCv: 150,
torqueKgfm: 20.0,
cambio: "Manual 5 marchas",
zeroACem: 8.5,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 53000 },
{ ano: 2023, valor: 62400 },
{ ano: 2024, valor: 71900 }
]
},
{
id: "audi-a3-18t-180cv-2004",
marca: "Audi",
modelo: "A3 1.8 20V Turbo (180 cv)",
ano: 2004,
codigoFipe: "008074-8",
fipeAtual: 46900,
motor: "1.8 20V Turbo Gasolina (AUQ)",
potenciaCv: 180,
torqueKgfm: 23.9,
cambio: "Manual 5 marchas",
zeroACem: 7.5,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 35000 },
{ ano: 2023, valor: 41000 },
{ ano: 2024, valor: 46900 }
]
},
  {
id: "saveiro-summer-18-1996",
marca: "Volkswagen",
modelo: "Saveiro Summer 1.8 AP",
ano: 1996,
codigoFipe: "005067-9",
fipeAtual: 61500,
motor: "1.8 8V AP Injeção monoponto",
potenciaCv: 98,
torqueKgfm: 15.2,
cambio: "Manual 5 marchas",
zeroACem: 11.4,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 44000 },
{ ano: 2023, valor: 52800 },
{ ano: 2024, valor: 61500 }
]
},
{
id: "parati-gti-20-16v-1999",
marca: "Volkswagen",
modelo: "Parati GTi 2.0 16V",
ano: 1999,
codigoFipe: "005115-2",
fipeAtual: 69900,
motor: "2.0 16V AP Gasolina",
potenciaCv: 145,
torqueKgfm: 18.4,
cambio: "Manual 5 marchas",
zeroACem: 8.8,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 51000 },
{ ano: 2023, valor: 60500 },
{ ano: 2024, valor: 69900 }
]
},
{
id: "f1000-turbo-diesel-1995",
marca: "Ford",
modelo: "F-1000 XLT 3.9 Turbo Diesel",
ano: 1995,
codigoFipe: "003044-9",
fipeAtual: 96500,
motor: "3.9 8V MWM TD229 EC4 Turbo Diesel",
potenciaCv: 122,
torqueKgfm: 38.0,
cambio: "Manual 5 marchas (Clark)",
zeroACem: 15.2,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 72000 },
{ ano: 2023, valor: 84200 },
{ ano: 2024, valor: 96500 }
]
},
  {
id: "d20-custom-deluxe-1994",
marca: "Chevrolet",
modelo: "D-20 Custom DeLuxe 4.0 Turbo Diesel",
ano: 1994,
codigoFipe: "004141-6",
fipeAtual: 112000,
motor: "4.2 18V MWM Sprint 6.07T 6 Cilindros",
potenciaCv: 168,
torqueKgfm: 43.3,
cambio: "Manual 5 marchas (ZF S5-420)",
zeroACem: 12.8,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 85000 },
{ ano: 2023, valor: 98500 },
{ ano: 2024, valor: 112000 }
]
},
{
id: "bandeirante-oj50-1998",
marca: "Toyota",
modelo: "Bandeirante OJ50-LV 3.7 Diesel 4x4",
ano: 1998,
codigoFipe: "002003-6",
fipeAtual: 118500,
motor: "3.7 8V Toyota 14B Diesel Aspirado",
potenciaCv: 96,
torqueKgfm: 24.5,
cambio: "Manual 5 marchas (Reduzida)",
zeroACem: 22.0,
fotos: { exterior: "", interior: "" },
historicoFipe: [
{ ano: 2021, valor: 89000 },
{ ano: 2023, valor: 103800 },
{ ano: 2024, valor: 118500 }
]
}
];
