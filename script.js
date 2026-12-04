/* =========================================================
   CAMBER Tyre & Fit — concept store (fictional)
   Front-end prototype by Compass Digital.
   All products, prices, stock, vehicles, workshops and slots
   below are DEMONSTRATION DATA. Nothing is sold or booked.
   ========================================================= */
"use strict";

/* ---------- DATA: edit products, sample vehicles and fees here ---------- */
const DATA = {
 "brands": {
  "HALVORN": "Premium touring and comfort",
  "VEYRA": "Performance and UHP",
  "OSTRAND": "SUV, 4×4 and all-terrain",
  "KESSICK": "Everyday passenger and van value",
  "CAMBER Line": "Our house range"
 },
 "products": [
  {
   "id": "halvorn-calm-t2-205-55-16",
   "brand": "HALVORN",
   "model": "Calm T2",
   "category": "touring",
   "width": 205,
   "profile": 55,
   "rim": 16,
   "load": "91",
   "speed": "V",
   "season": "Summer",
   "use": "Quiet, comfortable everyday and motorway driving",
   "description": "A touring pattern with closely spaced sipes and a continuous centre rib, designed with comfort and refinement in mind.",
   "price": 34500,
   "stock": "in-stock",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "halvorn-calm-t2-225-45-17",
   "brand": "HALVORN",
   "model": "Calm T2",
   "category": "touring",
   "width": 225,
   "profile": 45,
   "rim": 17,
   "load": "94",
   "speed": "W",
   "season": "Summer",
   "use": "Comfort-focused touring for larger saloons",
   "description": "The Calm T2 pattern in a lower-profile size for saloons that prioritise a settled, quiet ride.",
   "price": 41800,
   "stock": "low",
   "fits": [
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "halvorn-calm-t2-195-65-15",
   "brand": "HALVORN",
   "model": "Calm T2",
   "category": "touring",
   "width": 195,
   "profile": 65,
   "rim": 15,
   "load": "91",
   "speed": "H",
   "season": "Summer",
   "use": "Comfortable commuting",
   "description": "A taller sidewall version of the Calm T2 for compact cars and everyday commuting.",
   "price": 27900,
   "stock": "in-stock",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "halvorn-allway-4s-205-55-16",
   "brand": "HALVORN",
   "model": "Allway 4S",
   "category": "touring",
   "width": 205,
   "profile": 55,
   "rim": 16,
   "load": "94",
   "speed": "V",
   "season": "All-season",
   "use": "Year-round touring in changeable weather",
   "description": "An all-season touring pattern with directional shoulder blocks intended to channel water away from the contact patch.",
   "price": 37200,
   "stock": "in-stock",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "touring",
   "xl": true
  },
  {
   "id": "halvorn-vale-s-235-60-18",
   "brand": "HALVORN",
   "model": "Vale S",
   "category": "suv",
   "width": 235,
   "profile": 60,
   "rim": 18,
   "load": "103",
   "speed": "V",
   "season": "Summer",
   "use": "Comfort touring for SUVs and crossovers",
   "description": "An SUV touring tyre with a wide, stable footprint aimed at relaxed on-road driving.",
   "price": 52400,
   "stock": "in-stock",
   "fits": [
    "suv"
   ],
   "fam": "touring"
  },
  {
   "id": "halvorn-vale-s-225-65-17",
   "brand": "HALVORN",
   "model": "Vale S",
   "category": "suv",
   "width": 225,
   "profile": 65,
   "rim": 17,
   "load": "102",
   "speed": "H",
   "season": "Summer",
   "use": "Family crossover touring",
   "description": "The Vale S in a 17-inch size with a taller sidewall for crossovers on mixed urban roads.",
   "price": 46900,
   "stock": "order-in",
   "fits": [
    "suv"
   ],
   "fam": "touring"
  },
  {
   "id": "veyra-apex-s-225-45-17",
   "brand": "VEYRA",
   "model": "Apex S",
   "category": "performance",
   "width": 225,
   "profile": 45,
   "rim": 17,
   "load": "94",
   "speed": "Y",
   "season": "Summer",
   "use": "Spirited road driving",
   "description": "An asymmetric performance pattern: solid inner ribs for steering feel, open outer shoulder blocks for cornering support.",
   "price": 44600,
   "stock": "in-stock",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "performance",
   "xl": true
  },
  {
   "id": "veyra-apex-s-225-40-18",
   "brand": "VEYRA",
   "model": "Apex S",
   "category": "performance",
   "width": 225,
   "profile": 40,
   "rim": 18,
   "load": "92",
   "speed": "Y",
   "season": "Summer",
   "use": "Performance saloons and coupés",
   "description": "The Apex S in a low-profile 18-inch size for sharper response on performance saloons and coupés.",
   "price": 52900,
   "stock": "low",
   "fits": [
    "saloon",
    "coupe"
   ],
   "fam": "performance",
   "xl": true
  },
  {
   "id": "veyra-apex-s-245-40-18",
   "brand": "VEYRA",
   "model": "Apex S",
   "category": "performance",
   "width": 245,
   "profile": 40,
   "rim": 18,
   "load": "97",
   "speed": "Y",
   "season": "Summer",
   "use": "Wider rear fitments and staggered set-ups",
   "description": "A wider Apex S size often used as a rear fitment on staggered performance set-ups.",
   "price": 58300,
   "stock": "in-stock",
   "fits": [
    "saloon",
    "coupe"
   ],
   "fam": "performance",
   "xl": true
  },
  {
   "id": "veyra-apex-r-255-35-19",
   "brand": "VEYRA",
   "model": "Apex R",
   "category": "performance",
   "width": 255,
   "profile": 35,
   "rim": 19,
   "load": "96",
   "speed": "Y",
   "season": "Summer",
   "use": "High-performance road use",
   "description": "A focused summer pattern with large shoulder blocks and minimal siping, built for dry-road precision.",
   "price": 74800,
   "stock": "order-in",
   "fits": [
    "coupe"
   ],
   "fam": "performance",
   "xl": true
  },
  {
   "id": "veyra-apex-r-275-35-19",
   "brand": "VEYRA",
   "model": "Apex R",
   "category": "performance",
   "width": 275,
   "profile": 35,
   "rim": 19,
   "load": "100",
   "speed": "Y",
   "season": "Summer",
   "use": "Rear axle on staggered performance cars",
   "description": "The widest Apex R size, intended for the rear axle of staggered performance fitments.",
   "price": 82500,
   "stock": "order-in",
   "fits": [
    "coupe"
   ],
   "fam": "performance",
   "xl": true
  },
  {
   "id": "veyra-strada-255-50-19",
   "brand": "VEYRA",
   "model": "Strada",
   "category": "suv",
   "width": 255,
   "profile": 50,
   "rim": 19,
   "load": "107",
   "speed": "W",
   "season": "Summer",
   "use": "Performance SUVs",
   "description": "A performance SUV pattern that pairs a stiff outer shoulder with a continuous centre rib.",
   "price": 79900,
   "stock": "low",
   "fits": [
    "suv"
   ],
   "fam": "performance",
   "xl": true
  },
  {
   "id": "ostrand-ridge-at-265-70-17",
   "brand": "OSTRAND",
   "model": "Ridge AT",
   "category": "all-terrain",
   "width": 265,
   "profile": 70,
   "rim": 17,
   "load": "115",
   "speed": "T",
   "season": "All-terrain",
   "use": "Mixed tarmac, gravel and dirt",
   "description": "An all-terrain pattern with staggered open blocks and sidewall lugs, designed for vehicles that split their time between road and track.",
   "price": 58900,
   "stock": "in-stock",
   "fits": [
    "4x4",
    "pickup"
   ],
   "fam": "allterrain"
  },
  {
   "id": "ostrand-ridge-at-245-75-16",
   "brand": "OSTRAND",
   "model": "Ridge AT",
   "category": "4x4",
   "width": 245,
   "profile": 75,
   "rim": 16,
   "load": "111",
   "speed": "S",
   "season": "All-terrain",
   "use": "Working 4×4s and pickups",
   "description": "The Ridge AT in a classic 16-inch 4×4 size with a tall sidewall.",
   "price": 49800,
   "stock": "in-stock",
   "fits": [
    "4x4",
    "pickup"
   ],
   "fam": "allterrain"
  },
  {
   "id": "ostrand-ridge-at-265-65-17",
   "brand": "OSTRAND",
   "model": "Ridge AT",
   "category": "all-terrain",
   "width": 265,
   "profile": 65,
   "rim": 17,
   "load": "112",
   "speed": "T",
   "season": "All-terrain",
   "use": "SUVs that leave the tarmac",
   "description": "A slightly lower-profile Ridge AT for SUVs and pickups with 17-inch wheels.",
   "price": 56400,
   "stock": "low",
   "fits": [
    "4x4",
    "suv",
    "pickup"
   ],
   "fam": "allterrain"
  },
  {
   "id": "ostrand-ridge-at-285-70-17",
   "brand": "OSTRAND",
   "model": "Ridge AT",
   "category": "4x4",
   "width": 285,
   "profile": 70,
   "rim": 17,
   "load": "121",
   "speed": "S",
   "season": "All-terrain",
   "use": "Larger 4×4 and overland builds",
   "description": "The widest Ridge AT size, for larger 4×4s. Check clearance and load requirements carefully.",
   "price": 72300,
   "stock": "order-in",
   "fits": [
    "4x4",
    "pickup"
   ],
   "fam": "allterrain"
  },
  {
   "id": "ostrand-trail-ht-265-60-18",
   "brand": "OSTRAND",
   "model": "Trail HT",
   "category": "4x4",
   "width": 265,
   "profile": 60,
   "rim": 18,
   "load": "110",
   "speed": "H",
   "season": "Summer",
   "use": "Highway driving in 4×4s and SUVs",
   "description": "A highway-terrain pattern with robust ribs, aimed at 4×4s that spend most of their life on sealed roads.",
   "price": 61200,
   "stock": "in-stock",
   "fits": [
    "4x4",
    "suv"
   ],
   "fam": "van"
  },
  {
   "id": "ostrand-trail-ht-235-65-17",
   "brand": "OSTRAND",
   "model": "Trail HT",
   "category": "suv",
   "width": 235,
   "profile": 65,
   "rim": 17,
   "load": "108",
   "speed": "V",
   "season": "Summer",
   "use": "Everyday SUV driving",
   "description": "The Trail HT in a common SUV size with reinforced construction.",
   "price": 48700,
   "stock": "in-stock",
   "fits": [
    "suv"
   ],
   "fam": "van",
   "xl": true
  },
  {
   "id": "kessick-daily-e-175-65-14",
   "brand": "KESSICK",
   "model": "Daily E",
   "category": "passenger",
   "width": 175,
   "profile": 65,
   "rim": 14,
   "load": "82",
   "speed": "T",
   "season": "Summer",
   "use": "City and short-trip driving",
   "description": "A straightforward passenger pattern for small city cars, focused on value.",
   "price": 14900,
   "stock": "in-stock",
   "fits": [
    "hatch"
   ],
   "fam": "touring"
  },
  {
   "id": "kessick-daily-e-185-65-15",
   "brand": "KESSICK",
   "model": "Daily E",
   "category": "passenger",
   "width": 185,
   "profile": 65,
   "rim": 15,
   "load": "88",
   "speed": "H",
   "season": "Summer",
   "use": "Everyday passenger use",
   "description": "The Daily E in a popular 15-inch size for hatchbacks and small saloons.",
   "price": 17400,
   "stock": "in-stock",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "kessick-daily-e-195-65-15",
   "brand": "KESSICK",
   "model": "Daily E",
   "category": "passenger",
   "width": 195,
   "profile": 65,
   "rim": 15,
   "load": "91",
   "speed": "V",
   "season": "Summer",
   "use": "Everyday passenger use",
   "description": "A slightly wider Daily E for compact saloons.",
   "price": 19800,
   "stock": "in-stock",
   "fits": [
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "kessick-daily-e-205-55-16",
   "brand": "KESSICK",
   "model": "Daily E",
   "category": "passenger",
   "width": 205,
   "profile": 55,
   "rim": 16,
   "load": "91",
   "speed": "V",
   "season": "Summer",
   "use": "Everyday passenger use",
   "description": "The Daily E in one of the most common family-car sizes.",
   "price": 23600,
   "stock": "in-stock",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "kessick-cargo-v-195-75-16",
   "brand": "KESSICK",
   "model": "Cargo V",
   "category": "van",
   "width": 195,
   "profile": 75,
   "rim": 16,
   "load": "107/105",
   "speed": "R",
   "season": "Commercial",
   "use": "Light commercial vans",
   "description": "A reinforced commercial pattern for vans carrying regular loads. C-rated construction.",
   "price": 26900,
   "stock": "in-stock",
   "fits": [
    "van"
   ],
   "fam": "van",
   "c": true
  },
  {
   "id": "kessick-cargo-v-215-65-16",
   "brand": "KESSICK",
   "model": "Cargo V",
   "category": "van",
   "width": 215,
   "profile": 65,
   "rim": 16,
   "load": "109/107",
   "speed": "T",
   "season": "Commercial",
   "use": "Medium vans and minibuses",
   "description": "The Cargo V in a larger van size with a higher load index.",
   "price": 31400,
   "stock": "low",
   "fits": [
    "van"
   ],
   "fam": "van",
   "c": true
  },
  {
   "id": "kessick-cargo-v-225-70-15",
   "brand": "KESSICK",
   "model": "Cargo V",
   "category": "van",
   "width": 225,
   "profile": 70,
   "rim": 15,
   "load": "112/110",
   "speed": "R",
   "season": "Commercial",
   "use": "Heavier light-commercial use",
   "description": "A 15-inch Cargo V size for heavier light-commercial vehicles.",
   "price": 29600,
   "stock": "in-stock",
   "fits": [
    "van"
   ],
   "fam": "van",
   "c": true
  },
  {
   "id": "camber-c1-205-55-16",
   "brand": "CAMBER Line",
   "model": "C1",
   "category": "passenger",
   "width": 205,
   "profile": 55,
   "rim": 16,
   "load": "91",
   "speed": "V",
   "season": "Summer",
   "use": "Balanced everyday driving",
   "description": "Our own house range: a balanced passenger pattern with a centre rib and four circumferential grooves.",
   "price": 28400,
   "stock": "in-stock",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "camber-c1-215-60-16",
   "brand": "CAMBER Line",
   "model": "C1",
   "category": "passenger",
   "width": 215,
   "profile": 60,
   "rim": 16,
   "load": "95",
   "speed": "V",
   "season": "Summer",
   "use": "Balanced everyday driving",
   "description": "The C1 in a 16-inch size for larger saloons and small crossovers.",
   "price": 30900,
   "stock": "in-stock",
   "fits": [
    "saloon",
    "suv"
   ],
   "fam": "touring"
  },
  {
   "id": "camber-c1-195-65-15",
   "brand": "CAMBER Line",
   "model": "C1",
   "category": "passenger",
   "width": 195,
   "profile": 65,
   "rim": 15,
   "load": "91",
   "speed": "H",
   "season": "Summer",
   "use": "Balanced everyday driving",
   "description": "The C1 in a 15-inch size for compact cars.",
   "price": 22900,
   "stock": "order-in",
   "fits": [
    "hatch",
    "saloon"
   ],
   "fam": "touring"
  },
  {
   "id": "veyra-arc-f-120-70-17",
   "brand": "VEYRA",
   "model": "Arc F",
   "category": "motorcycle",
   "width": 120,
   "profile": 70,
   "rim": 17,
   "load": "58",
   "speed": "W",
   "season": "Summer",
   "use": "Sport-touring motorcycles (front)",
   "description": "A front motorcycle tyre with a rounded profile and long slash grooves. Front fitment only.",
   "price": 32800,
   "stock": "in-stock",
   "fits": [
    "moto"
   ],
   "fam": "moto",
   "position": "Front"
  },
  {
   "id": "veyra-arc-r-180-55-17",
   "brand": "VEYRA",
   "model": "Arc R",
   "category": "motorcycle",
   "width": 180,
   "profile": 55,
   "rim": 17,
   "load": "73",
   "speed": "W",
   "season": "Summer",
   "use": "Sport-touring motorcycles (rear)",
   "description": "The rear partner to the Arc F, with a wider, flatter centre. Rear fitment only.",
   "price": 41600,
   "stock": "low",
   "fits": [
    "moto"
   ],
   "fam": "moto",
   "position": "Rear"
  },
  {
   "id": "kessick-commute-m-110-70-17",
   "brand": "KESSICK",
   "model": "Commute M",
   "category": "motorcycle",
   "width": 110,
   "profile": 70,
   "rim": 17,
   "load": "54",
   "speed": "H",
   "season": "Summer",
   "use": "Commuter motorcycles",
   "description": "A practical commuter motorcycle tyre. Check front or rear fitment for your machine.",
   "price": 15800,
   "stock": "in-stock",
   "fits": [
    "moto"
   ],
   "fam": "moto",
   "position": "Front/Rear"
  }
 ],
 "vehicles": [
  {
   "make": "Norvik",
   "model": "Ellis",
   "class": "hatch",
   "years": [
    2019,
    2025
   ],
   "variants": [
    {
     "name": "1.2 Comfort",
     "sizes": [
      "185/65 R15"
     ],
     "minLoad": 88,
     "minSpeed": "H"
    },
    {
     "name": "1.5 Sport",
     "sizes": [
      "205/55 R16",
      "195/65 R15"
     ],
     "minLoad": 91,
     "minSpeed": "V"
    }
   ]
  },
  {
   "make": "Norvik",
   "model": "Saro",
   "class": "saloon",
   "years": [
    2018,
    2025
   ],
   "variants": [
    {
     "name": "Base",
     "sizes": [
      "195/65 R15"
     ],
     "minLoad": 91,
     "minSpeed": "H"
    },
    {
     "name": "Executive",
     "sizes": [
      "225/45 R17",
      "205/55 R16"
     ],
     "minLoad": 91,
     "minSpeed": "V"
    }
   ]
  },
  {
   "make": "Norvik",
   "model": "Fjell",
   "class": "suv",
   "years": [
    2020,
    2025
   ],
   "variants": [
    {
     "name": "1.6 FWD",
     "sizes": [
      "225/65 R17"
     ],
     "minLoad": 102,
     "minSpeed": "H"
    },
    {
     "name": "2.0 AWD",
     "sizes": [
      "235/60 R18",
      "235/65 R17"
     ],
     "minLoad": 103,
     "minSpeed": "V"
    }
   ]
  },
  {
   "make": "Calder",
   "model": "Brisk",
   "class": "hatch",
   "years": [
    2016,
    2023
   ],
   "variants": [
    {
     "name": "1.0",
     "sizes": [
      "175/65 R14"
     ],
     "minLoad": 82,
     "minSpeed": "T"
    },
    {
     "name": "1.2 Plus",
     "sizes": [
      "185/65 R15"
     ],
     "minLoad": 88,
     "minSpeed": "H"
    }
   ]
  },
  {
   "make": "Calder",
   "model": "Torrent",
   "class": "coupe",
   "years": [
    2021,
    2025
   ],
   "variants": [
    {
     "name": "GT",
     "sizes": [
      "225/40 R18",
      "245/40 R18"
     ],
     "minLoad": 92,
     "minSpeed": "Y",
     "note": "Sample staggered fitment: narrower front, wider rear."
    },
    {
     "name": "GT-R",
     "sizes": [
      "255/35 R19",
      "275/35 R19"
     ],
     "minLoad": 96,
     "minSpeed": "Y",
     "note": "Sample staggered fitment: narrower front, wider rear."
    }
   ]
  },
  {
   "make": "Calder",
   "model": "Ridgeback",
   "class": "4x4",
   "years": [
    2017,
    2025
   ],
   "variants": [
    {
     "name": "Work",
     "sizes": [
      "245/75 R16"
     ],
     "minLoad": 111,
     "minSpeed": "S"
    },
    {
     "name": "Trail",
     "sizes": [
      "265/70 R17",
      "265/65 R17"
     ],
     "minLoad": 112,
     "minSpeed": "S"
    },
    {
     "name": "Overland",
     "sizes": [
      "285/70 R17",
      "265/60 R18"
     ],
     "minLoad": 110,
     "minSpeed": "S"
    }
   ]
  },
  {
   "make": "Calder",
   "model": "Haul",
   "class": "van",
   "years": [
    2015,
    2025
   ],
   "variants": [
    {
     "name": "Short wheelbase",
     "sizes": [
      "195/75 R16"
     ],
     "minLoad": 107,
     "minSpeed": "R",
     "c": true
    },
    {
     "name": "Long wheelbase",
     "sizes": [
      "215/65 R16",
      "225/70 R15"
     ],
     "minLoad": 109,
     "minSpeed": "R",
     "c": true
    }
   ]
  },
  {
   "make": "Aster",
   "model": "Cove",
   "class": "suv",
   "years": [
    2022,
    2025
   ],
   "variants": [
    {
     "name": "Sport",
     "sizes": [
      "255/50 R19"
     ],
     "minLoad": 107,
     "minSpeed": "W"
    },
    {
     "name": "Touring",
     "sizes": [
      "235/60 R18"
     ],
     "minLoad": 103,
     "minSpeed": "V"
    }
   ]
  },
  {
   "make": "Aster",
   "model": "Kite 700",
   "class": "moto",
   "years": [
    2020,
    2025
   ],
   "variants": [
    {
     "name": "Standard",
     "sizes": [
      "120/70 R17",
      "180/55 R17"
     ],
     "minLoad": 58,
     "minSpeed": "W",
     "note": "Sample fitment: 120/70 front, 180/55 rear."
    }
   ]
  },
  {
   "make": "Aster",
   "model": "Pulse 125",
   "class": "moto",
   "years": [
    2018,
    2025
   ],
   "variants": [
    {
     "name": "Standard",
     "sizes": [
      "110/70 R17"
     ],
     "minLoad": 54,
     "minSpeed": "H"
    }
   ]
  }
 ],
 "workshops": [
  {
   "id": "hub",
   "name": "Demo Workshop · Main Hub",
   "detail": "Our primary demo fitting bay",
   "bays": 4
  },
  {
   "id": "north",
   "name": "Demo Partner · North Bay",
   "detail": "Illustrative partner location",
   "bays": 2
  },
  {
   "id": "harbour",
   "name": "Demo Partner · Harbour Bay",
   "detail": "Illustrative partner location",
   "bays": 2
  }
 ],
 "fees": {
  "delivery": 2500,
  "fitting": 1800,
  "fittingIncludes": [
   "Fitting",
   "Balancing",
   "New valve",
   "Old tyre recycling"
  ]
 }
};

/* =========================================================
   Reference tables (standard tyre codes) + presentation meta
   ========================================================= */
const LOAD_KG = { 54: 212, 58: 236, 73: 365, 82: 475, 88: 560, 91: 615, 92: 630, 94: 670, 95: 690, 96: 710, 97: 730, 100: 800, 102: 850, 103: 875, 105: 925, 107: 975, 108: 1000, 109: 1030, 110: 1060, 111: 1090, 112: 1120, 115: 1215, 116: 1250, 121: 1450 };
const SPEED_KMH = { Q: 160, R: 170, S: 180, T: 190, U: 200, H: 210, V: 240, W: 270, Y: 300 };
const SPEED_ORDER = ['Q', 'R', 'S', 'T', 'U', 'H', 'V', 'W', 'Y'];
const CLASS_LABEL = { hatch: 'Hatchback', saloon: 'Saloon', coupe: 'Coupé', suv: 'SUV / crossover', '4x4': '4×4', pickup: 'Pickup', van: 'Van', moto: 'Motorcycle' };
const CATS = [
  { key: 'passenger', name: 'Passenger', line: 'Everyday hatchbacks and saloons: balanced, quiet, good value.', img: 'cat-passenger', tyre: 'kessick-daily-e-205-55-16', alt: 'A wet city street at night with blue reflections.' },
  { key: 'touring', name: 'Touring', line: 'Long-distance comfort with lower road noise in mind.', img: 'cat-touring', tyre: 'halvorn-calm-t2-205-55-16', alt: 'An empty road running into dark, forested mountains at dusk.' },
  { key: 'performance', name: 'Performance', line: 'Sharper steering response for spirited driving.', img: 'cat-performance', tyre: 'veyra-apex-s-225-45-17', alt: 'Light trails tracing hairpin bends on a mountain pass.' },
  { key: 'suv', name: 'SUV', line: 'Larger sizes and higher load ratings for crossovers and SUVs.', img: 'cat-suv', tyre: 'halvorn-vale-s-235-60-18', alt: 'A winding road across bare hills under a heavy sky.' },
  { key: '4x4', name: '4×4', line: 'Highway and mixed-use patterns for working 4×4s.', img: 'cat-4x4', tyre: 'ostrand-trail-ht-265-60-18', alt: 'A rough, rocky track through a green mountain valley.' },
  { key: 'all-terrain', name: 'All-terrain', line: 'Open, staggered blocks for gravel, dirt and tarmac.', img: 'cat-allterrain', tyre: 'ostrand-ridge-at-265-70-17', alt: 'A muddy track with deep tyre ruts and puddles.' },
  { key: 'van', name: 'Van', line: 'Reinforced, C-rated tyres for light commercial loads.', img: 'cat-van', tyre: 'kessick-cargo-v-215-65-16', alt: 'A road curving past a long warehouse building.' },
  { key: 'motorcycle', name: 'Motorcycle', line: 'Rounded profiles built to lean. Front and rear specific.', img: 'cat-moto', tyre: 'veyra-arc-f-120-70-17', alt: 'A coastal road curving around a cliff beside a grey sea.' },
];
const TIERS = { HALVORN: 'Premium', VEYRA: 'Premium', OSTRAND: 'Mid–premium', KESSICK: 'Value', 'CAMBER Line': 'Mid' };
const STOCK = { 'in-stock': ['In stock', 'in'], low: ['Low stock', 'low'], 'order-in': ['Order in', 'order'] };
const CART_KEY = 'camber.cart.v1';

/* =========================================================
   Utilities
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lkr = (n) => 'LKR ' + Math.round(n).toLocaleString('en-US');
const P = Object.fromEntries(DATA.products.map((p) => [p.id, p]));
const sizeOf = (p) => `${p.width}/${p.profile} R${p.rim}${p.c ? 'C' : ''}`;
const fullSize = (p) => `${sizeOf(p)} ${p.load}${p.speed}`;
const sizeKey = (w, pr, r) => `${w}/${pr} R${r}`;
const loadNum = (l) => parseInt(String(l), 10);
const speedRank = (s) => SPEED_ORDER.indexOf(s);
const img = (p, small) => `assets/tyres/tyre-${p.id}${small ? '-400' : ''}.webp`;
const catName = (k) => (CATS.find((c) => c.key === k) || { name: k }).name;
const uniq = (a) => [...new Set(a)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let lenis = null;

function toast(msg) {
  const t = $('[data-toast]'); t.textContent = msg; t.classList.add('is-on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('is-on'), 2600);
}
function scrollToEl(el) {
  if (!el) return;
  const off = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--head-h')) || 64) - 8;
  if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.2 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: reduced.matches ? 'auto' : 'smooth' });
}
function stockPill(p) { const [t, c] = STOCK[p.stock]; return `<span class="pill pill--${c}">Sample · ${t}</span>`; }

/* =========================================================
   Cart store (localStorage)
   ========================================================= */
const Cart = {
  items: [],
  load() { try { this.items = (JSON.parse(localStorage.getItem(CART_KEY)) || []).filter((i) => P[i.id] && i.qty > 0); } catch { this.items = []; } },
  save() { try { localStorage.setItem(CART_KEY, JSON.stringify(this.items)); } catch {} renderCartCount(); if (Overlay.isOpen('cart')) renderCart(); },
  add(id, qty) { const it = this.items.find((i) => i.id === id); if (it) it.qty = Math.min(8, it.qty + qty); else this.items.push({ id, qty: Math.min(8, qty) }); this.save(); },
  set(id, qty) { const it = this.items.find((i) => i.id === id); if (!it) return; it.qty = Math.max(1, Math.min(8, qty)); this.save(); },
  remove(id) { this.items = this.items.filter((i) => i.id !== id); this.save(); },
  clear() { this.items = []; this.save(); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.items.reduce((s, i) => s + P[i.id].price * i.qty, 0); },
};
function renderCartCount() {
  const n = Cart.count();
  $$('[data-cart-count]').forEach((el) => { el.textContent = n; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  $$('.cart-btn').forEach((b) => b.setAttribute('aria-label', `Open cart, ${n} ${n === 1 ? 'tyre' : 'tyres'}`));
}

/* =========================================================
   Overlay manager: focus trap, Esc, scroll lock, Lenis pause
   ========================================================= */
const Overlay = {
  stack: [],
  els: {},
  isOpen(name) { return this.stack.some((s) => s.name === name); },
  open(name, el, { scrim = true } = {}) {
    if (this.isOpen(name)) return;
    const ret = document.activeElement;
    el.hidden = false; void el.offsetWidth; el.classList.add('is-on');
    this.stack.push({ name, el, ret, scrim });
    if (scrim) { const s = $('[data-scrim]'); s.hidden = false; void s.offsetWidth; s.classList.add('is-on'); }
    document.body.classList.add('is-locked'); lenis && lenis.stop();
    const f = el.querySelector('[data-autofocus]') || el.querySelector('h2[tabindex], button, [href], input, select, textarea');
    setTimeout(() => f && f.focus({ preventScroll: true }), 60);
  },
  close(name) {
    const i = name ? this.stack.findIndex((s) => s.name === name) : this.stack.length - 1;
    if (i < 0) return;
    const [s] = this.stack.splice(i, 1);
    s.el.classList.remove('is-on');
    setTimeout(() => { if (!this.isOpen(s.name)) s.el.hidden = true; }, 480);
    if (!this.stack.some((x) => x.scrim)) { const sc = $('[data-scrim]'); sc.classList.remove('is-on'); setTimeout(() => { if (!this.stack.some((x) => x.scrim)) sc.hidden = true; }, 360); }
    if (!this.stack.length) { document.body.classList.remove('is-locked'); lenis && lenis.start(); }
    if (s.ret && document.contains(s.ret)) s.ret.focus({ preventScroll: true });
  },
  top() { return this.stack[this.stack.length - 1]; },
};
document.addEventListener('keydown', (e) => {
  const t = Overlay.top();
  if (!t) return;
  if (e.key === 'Escape') { e.preventDefault(); closeNamed(t.name); return; }
  if (e.key === 'Tab') {
    const f = $$('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])', t.el).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
function closeNamed(name) {
  if (name === 'filters') closeFilters(); else if (name === 'menu') toggleMenu(false); else Overlay.close(name);
}
$('[data-scrim]').addEventListener('click', () => { const t = Overlay.top(); if (t) closeNamed(t.name); });
document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-close]');
  if (c) { const host = c.closest('[data-pd]') ? 'pd' : c.closest('[data-cart]') ? 'cart' : c.closest('[data-compare]') ? 'compare' : c.closest('[data-checkout]') ? 'checkout' : null; if (host) Overlay.close(host); }
});

/* =========================================================
   Header + mobile menu + anchor links
   ========================================================= */
const head = $('[data-head]');
addEventListener('scroll', () => head.classList.toggle('is-scrolled', scrollY > 40), { passive: true });
const menuBtn = $('[data-menu-btn]'), menu = $('[data-mobile-menu]');
function toggleMenu(open) {
  const on = open ?? menuBtn.getAttribute('aria-expanded') !== 'true';
  menuBtn.setAttribute('aria-expanded', on);
  if (on) { menu.hidden = false; Overlay.stack.push({ name: 'menu', el: menu, ret: menuBtn, scrim: false }); document.body.classList.add('is-locked'); lenis && lenis.stop(); }
  else { menu.hidden = true; Overlay.stack = Overlay.stack.filter((s) => s.name !== 'menu'); if (!Overlay.stack.length) { document.body.classList.remove('is-locked'); lenis && lenis.start(); } }
}
menuBtn.addEventListener('click', () => toggleMenu());
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  const t = document.getElementById(id.slice(1));
  if (!t) return;
  e.preventDefault();
  if (menuBtn.getAttribute('aria-expanded') === 'true') toggleMenu(false);
  if (a.hasAttribute('data-shop-all')) { clearFilters(); }
  scrollToEl(t);
  history.replaceState(null, '', id);
});
$$('[data-open-cart]').forEach((b) => b.addEventListener('click', openCart));
$$('[data-fee="delivery"]').forEach((e) => (e.textContent = lkr(DATA.fees.delivery)));
$$('[data-fee="fitting"]').forEach((e) => (e.textContent = lkr(DATA.fees.fitting)));

/* =========================================================
   Size chain helper (width → profile → rim)
   ========================================================= */
function sizeChain(wSel, pSel, rSel, { any = false, onChange } = {}) {
  const prods = DATA.products;
  const opt = (v, t) => `<option value="${v}">${t}</option>`;
  const ph = (t) => opt('', t);
  const widths = uniq(prods.map((p) => p.width)).sort((a, b) => a - b);
  wSel.innerHTML = ph(any ? 'Any' : 'Select') + widths.map((w) => opt(w, w)).join('');
  function fill() {
    const w = +wSel.value, pr = +pSel.value;
    const profs = uniq(prods.filter((p) => !w || p.width === w).map((p) => p.profile)).sort((a, b) => a - b);
    const keepP = profs.includes(pr) ? pr : '';
    pSel.innerHTML = ph(any ? 'Any' : w ? 'Select' : '—') + profs.map((x) => opt(x, x)).join('');
    pSel.value = keepP; pSel.disabled = !any && !w;
    const p2 = +pSel.value;
    const rims = uniq(prods.filter((p) => (!w || p.width === w) && (!p2 || p.profile === p2)).map((p) => p.rim)).sort((a, b) => a - b);
    const r = +rSel.value;
    rSel.innerHTML = ph(any ? 'Any' : p2 ? 'Select' : '—') + rims.map((x) => opt(x, 'R' + x)).join('');
    rSel.value = rims.includes(r) ? r : (!any && rims.length === 1 && p2 ? rims[0] : '');
    rSel.disabled = !any && !p2;
  }
  [wSel, pSel, rSel].forEach((s) => s.addEventListener('change', () => { fill(); onChange && onChange(); }));
  fill();
  return { fill, get: () => ({ width: +wSel.value || 0, profile: +pSel.value || 0, rim: +rSel.value || 0 }),
    set(v) { wSel.value = v.width || ''; fill(); pSel.value = v.profile || ''; fill(); rSel.value = v.rim || ''; fill(); } };
}

/* =========================================================
   Result cards (finder, style)
   ========================================================= */
function rcard(p, labels = []) {
  return `<li><button class="rcard" type="button" data-pid="${p.id}">
    <img src="${img(p, 1)}" alt="" width="88" height="88" loading="lazy">
    <span><span class="rcard__b">${esc(p.brand)}</span><span class="rcard__m" style="display:block">${esc(p.model)}</span>
    <span class="rcard__s">${fullSize(p)} · ${esc(p.season)}</span>
    <span class="rcard__row">${labels.join('')}<span class="rcard__p">${lkr(p.price)}</span></span></span>
  </button></li>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-pid]'); if (b && !e.target.closest('[data-cmp]')) openProduct(b.dataset.pid); });

/* =========================================================
   FINDER — tabs
   ========================================================= */
const tabs = $$('[role="tab"]'), tablist = $('.tabs');
function selectTab(t, focus) {
  tabs.forEach((b) => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
  tablist.dataset.active = t.dataset.tab;
  $('[data-finder-results]').innerHTML = '';
  focus && t.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length], true); }
  });
});

/* FINDER — by size */
const sizeForm = $('[data-size-form]');
const preview = $('[data-size-preview]');
const finderSize = sizeChain($('[data-size="width"]'), $('[data-size="profile"]'), $('[data-size="rim"]'), { onChange: updatePreview });
function updatePreview() {
  const v = finderSize.get();
  const set = (k, val, blank) => { const s = $(`[data-p="${k}"]`, preview); s.textContent = val || blank; s.classList.toggle('set', !!val); };
  set('w', v.width, '———'); set('p', v.profile, '——'); set('r', v.rim, '——');
}
sizeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = finderSize.get(), out = $('[data-finder-results]');
  if (!v.width || !v.profile || !v.rim) {
    const miss = !v.width ? 'width' : !v.profile ? 'profile' : 'rim';
    out.innerHTML = `<div class="res-empty"><h3>Choose a ${miss} to continue.</h3><p>All three parts of the size are needed to match tyres exactly.</p></div>`;
    $(`[data-size="${miss}"]`).focus(); return;
  }
  renderSizeResults(v);
});
$('[data-size-reset]').addEventListener('click', () => { finderSize.set({}); updatePreview(); $('[data-finder-results]').innerHTML = ''; });
function renderSizeResults(v) {
  const out = $('[data-finder-results]');
  const exact = DATA.products.filter((p) => p.width === v.width && p.profile === v.profile && p.rim === v.rim);
  const isMoto = exact.some((p) => p.category === 'motorcycle');
  const near = DATA.products.filter((p) => p.rim === v.rim && !exact.includes(p) && (p.category === 'motorcycle') === isMoto).slice(0, 4);
  const key = sizeKey(v.width, v.profile, v.rim);
  out.innerHTML = `
    <div class="res-summary"><h3>${exact.length} sample ${exact.length === 1 ? 'tyre' : 'tyres'} <span class="mono">${key}</span></h3>
    <p>Exact size matches from the demo catalogue.</p></div>
    ${exact.length ? `<ul class="res-cards">${exact.map((p) => rcard(p, ['<span class="pill pill--fit">✓ Matches size</span>', stockPill(p)])).join('')}</ul>`
      : `<div class="res-empty"><h3>No exact match in the demo catalogue.</h3><p>Try a nearby size below, or check the size on your sidewall.</p></div>`}
    ${near.length ? `<div class="res-group"><p class="res-group__h">Other sizes on R${v.rim}: not interchangeable</p><p class="res-note">Shown for browsing only. Only fit a different size if your vehicle manufacturer approves it.</p><ul class="res-cards">${near.map((p) => rcard(p, [`<span class="pill">${sizeOf(p)}</span>`])).join('')}</ul></div>` : ''}
    <div class="res-actions"><button class="btn btn--line" type="button" data-to-shop='${JSON.stringify({ width: v.width, profile: v.profile, rim: v.rim })}'>Open ${key} in the catalogue</button></div>`;
  out.focus({ preventScroll: true });
}

/* FINDER — by sample vehicle */
const vSel = { make: $('[data-veh="make"]'), model: $('[data-veh="model"]'), year: $('[data-veh="year"]'), variant: $('[data-veh="variant"]') };
const optHtml = (vals, ph) => `<option value="">${ph}</option>` + vals.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
vSel.make.innerHTML = optHtml(uniq(DATA.vehicles.map((v) => v.make)).map((m) => [m, m]), 'Select');
function vehChain(from) {
  const make = vSel.make.value;
  if (from === 'make') {
    const models = DATA.vehicles.filter((v) => v.make === make);
    vSel.model.innerHTML = optHtml(models.map((v) => [v.model, `${v.model} · ${CLASS_LABEL[v.class]}`]), make ? 'Select' : 'Select make first');
    vSel.model.disabled = !make;
  }
  const veh = DATA.vehicles.find((v) => v.make === make && v.model === vSel.model.value);
  if (from === 'make' || from === 'model') {
    const yrs = veh ? Array.from({ length: veh.years[1] - veh.years[0] + 1 }, (_, i) => veh.years[1] - i) : [];
    vSel.year.innerHTML = optHtml(yrs.map((y) => [y, y]), veh ? 'Select' : 'Select model first'); vSel.year.disabled = !veh;
  }
  if (from !== 'variant') {
    const ok = veh && vSel.year.value;
    vSel.variant.innerHTML = optHtml(ok ? veh.variants.map((x) => [x.name, x.name]) : [], ok ? 'Select' : 'Select year first'); vSel.variant.disabled = !ok;
    if (ok && veh.variants.length === 1) vSel.variant.value = veh.variants[0].name;
  }
}
['make', 'model', 'year', 'variant'].forEach((k) => vSel[k].addEventListener('change', () => vehChain(k)));
vehChain('make');
$('[data-veh-reset]').addEventListener('click', () => { vSel.make.value = ''; vehChain('make'); $('[data-finder-results]').innerHTML = ''; });
$('[data-vehicle-form]').addEventListener('submit', (e) => {
  e.preventDefault();
  const out = $('[data-finder-results]');
  const miss = ['make', 'model', 'year', 'variant'].find((k) => !vSel[k].value);
  if (miss) { out.innerHTML = `<div class="res-empty"><h3>Choose a ${miss} to continue.</h3><p>Pick make, model, year and variant to see the sample sizes.</p></div>`; vSel[miss].focus(); return; }
  const veh = DATA.vehicles.find((v) => v.make === vSel.make.value && v.model === vSel.model.value);
  const variant = veh.variants.find((x) => x.name === vSel.variant.value);
  const groups = variant.sizes.map((s) => {
    const [w, pr, r] = s.match(/(\d+)\/(\d+) R(\d+)/).slice(1).map(Number);
    const list = DATA.products.filter((p) => p.width === w && p.profile === pr && p.rim === r);
    return { s, list };
  });
  const total = groups.reduce((n, g) => n + g.list.length, 0);
  const labels = (p) => {
    const l = ['<span class="pill pill--fit">✓ Sample size</span>'];
    if (p.fits.includes(veh.class)) l.push('<span class="pill pill--fit">Listed for this vehicle type</span>');
    const loadOk = loadNum(p.load) >= variant.minLoad, spdOk = speedRank(p.speed) >= speedRank(variant.minSpeed);
    const cOk = !variant.c || p.c;
    if (!loadOk || !spdOk || !cOk) l.push(`<span class="pill pill--warn">Check ${!cOk ? 'C rating' : !loadOk ? 'load' : 'speed'} rating</span>`);
    if (p.position) l.push(`<span class="pill">${esc(p.position)}</span>`);
    return l;
  };
  out.innerHTML = `
    <div class="res-summary"><h3>${esc(veh.make)} ${esc(veh.model)} <span class="mono">${esc(vSel.year.value)} · ${esc(variant.name)}</span></h3>
    <p>${total} sample ${total === 1 ? 'tyre' : 'tyres'} across ${groups.length} sample ${groups.length === 1 ? 'size' : 'sizes'} · minimum ${variant.minLoad}${variant.minSpeed} in the demo data.</p></div>
    ${variant.note ? `<p class="res-note">${esc(variant.note)}</p>` : ''}
    ${groups.map((g) => `<div class="res-group"><p class="res-group__h">Sample size ${g.s}</p>${g.list.length ? `<ul class="res-cards">${g.list.map((p) => rcard(p, labels(p))).join('')}</ul>` : '<p class="res-note">No demo products in this size.</p>'}</div>`).join('')}
    <div class="res-actions"><button class="btn btn--line" type="button" data-to-shop='${JSON.stringify({ q: '', cats: [], vehicleClass: veh.class })}' hidden></button></div>`;
  out.focus({ preventScroll: true });
});
document.addEventListener('click', (e) => { const b = e.target.closest('[data-to-shop]'); if (b) { applyShop(JSON.parse(b.dataset.toShop)); } });

/* =========================================================
   CATEGORIES + COLLECTIONS render
   ========================================================= */
$('[data-cats-track]').innerHTML = CATS.map((c, i) => {
  const n = DATA.products.filter((p) => p.category === c.key).length;
  const t = P[c.tyre];
  return `<li class="cat">
    <figure class="cat__fig">
      <img class="cat__photo" src="assets/img/${c.img}-600.webp" srcset="assets/img/${c.img}-600.webp 600w, assets/img/${c.img}-1200.webp 1200w" sizes="(min-width: 1024px) 30vw, 78vw" alt="${esc(c.alt)}" width="1200" height="1500" loading="lazy">
      <img class="cat__tyre" src="${img(t, 1)}" alt="" width="400" height="400" loading="lazy">
    </figure>
    <span class="cat__num">${String(i + 1).padStart(2, '0')} / 08</span>
    <div class="cat__body">
      <h3 class="cat__name">${c.name}</h3>
      <p class="cat__line">${c.line}</p>
      <button class="cat__link" type="button" data-to-shop='${JSON.stringify({ cats: [c.key] })}'>Shop ${c.name.toLowerCase()} <span class="mono">${n}</span></button>
    </div></li>`;
}).join('');

const BRANDS = Object.keys(DATA.brands);
$('[data-coll-list]').innerHTML = BRANDS.map((b, i) => {
  const models = uniq(DATA.products.filter((p) => p.brand === b).map((p) => p.model));
  const prices = DATA.products.filter((p) => p.brand === b).map((p) => p.price);
  return `<li class="coll-item" data-i="${i}">
    <div class="coll-item__top"><h3 class="coll-item__name">${esc(b)}</h3><span class="pill coll-item__tier">${TIERS[b]}</span></div>
    <p class="coll-item__pos">${esc(DATA.brands[b])}</p>
    <div class="coll-item__more"><div>
      <div class="coll-item__models">${models.map((m) => `<span class="pill">${esc(m)}</span>`).join('')}<span class="pill pill--demo">${lkr(Math.min(...prices))}–${Math.round(Math.max(...prices) / 1000)}k</span></div>
      <button class="coll-item__go" type="button" data-to-shop='${JSON.stringify({ brands: [b] })}'>View the ${esc(b)} range →</button>
    </div></div></li>`;
}).join('');

/* =========================================================
   DRIVING STYLE
   ========================================================= */
const styleForm = $('[data-style-form]');
styleForm.addEventListener('change', () => {
  const f = Object.fromEntries(new FormData(styleForm));
  const out = $('[data-style-result]');
  if (!f.road || !f.priority || !f.vehicle) {
    const left = ['road', 'priority', 'vehicle'].filter((k) => !f[k]).length;
    out.innerHTML = `<p class="style__placeholder">${left} more ${left === 1 ? 'question' : 'questions'} to go.</p>`; return;
  }
  let cat, why;
  const v = f.vehicle;
  if (v === 'moto') { cat = 'motorcycle'; why = 'Motorcycle tyres are front- or rear-specific with rounded profiles. Check the sizes in your handbook for each end.'; }
  else if (v === 'van' || f.road === 'loads') { cat = v === 'van' ? 'van' : (v === '4x4' ? '4x4' : v === 'suv' ? 'suv' : 'van'); why = 'Regular loads call for the right load index. C-rated van tyres are built with reinforced construction.'; }
  else if (v === '4x4') { cat = f.road === 'rough' || f.priority === 'offroad' ? 'all-terrain' : '4x4'; why = cat === 'all-terrain' ? 'Open, staggered tread blocks are designed for loose surfaces, with a compromise in road noise.' : 'A highway-terrain pattern suits 4×4s that mostly stay on sealed roads.'; }
  else if (f.road === 'rough' || f.priority === 'offroad') { cat = v === 'suv' ? 'all-terrain' : 'passenger'; why = v === 'suv' ? 'An all-terrain pattern suits an SUV that regularly leaves the tarmac. Check the size options for your vehicle.' : 'Most hatchbacks and saloons are best served by a robust passenger tyre on rougher roads. All-terrain sizes rarely suit them.'; }
  else if (f.road === 'winding' || f.priority === 'handling' || v === 'coupe') { cat = v === 'suv' ? 'suv' : 'performance'; why = 'Stiffer shoulders and solid ribs are typical of tyres aimed at steering response.'; }
  else if (f.priority === 'comfort' || f.road === 'motorway') { cat = v === 'suv' ? 'suv' : 'touring'; why = 'Touring patterns usually prioritise comfort and lower noise over long distances.'; }
  else { cat = v === 'suv' ? 'suv' : 'passenger'; why = 'A balanced passenger tyre is a sensible all-round choice for city driving and value.'; }
  const cls = v === 'hatch' ? ['hatch', 'saloon'] : v === '4x4' ? ['4x4', 'pickup'] : [v];
  let picks = DATA.products.filter((p) => p.category === cat && p.fits.some((x) => cls.includes(x)));
  if (cat === 'suv' && (f.road === 'winding' || f.priority === 'handling')) picks.sort((a, b) => (b.brand === 'VEYRA') - (a.brand === 'VEYRA'));
  if (f.priority === 'value') picks.sort((a, b) => a.price - b.price);
  if (!picks.length) picks = DATA.products.filter((p) => p.category === cat);
  out.innerHTML = `<div class="style-out"><p class="eyebrow">Suggested category</p><h3>${catName(cat)}</h3><p>${why}</p>
    <ul class="res-cards">${picks.slice(0, 3).map((p) => rcard(p, [stockPill(p)])).join('')}</ul>
    <div class="res-actions"><button class="btn btn--accent" type="button" data-to-shop='${JSON.stringify({ cats: [cat] })}'>See all ${catName(cat).toLowerCase()} tyres</button><a class="btn btn--line" href="#finder">Find my exact size</a></div>
    <p class="fineprint">This is general guidance, not a fitment check. Your size, load and speed rating come from your vehicle's handbook.</p></div>`;
});

/* =========================================================
   SHOP — filters, sort, list
   ========================================================= */
const prices = DATA.products.map((p) => p.price);
const PMIN = Math.floor(Math.min(...prices) / 1000) * 1000, PMAX = Math.ceil(Math.max(...prices) / 1000) * 1000;
const F = { q: '', width: 0, profile: 0, rim: 0, cats: [], brands: [], pmin: PMIN, pmax: PMAX, stock: false, sort: 'featured' };
const shopChain = sizeChain($('[data-f="width"]'), $('[data-f="profile"]'), $('[data-f="rim"]'), { any: true, onChange() { Object.assign(F, shopChain.get()); renderShop(); } });
const countBy = (k, v) => DATA.products.filter((p) => p[k] === v).length;
$('[data-f-cats]').innerHTML = CATS.map((c) => `<label class="check"><input type="checkbox" value="${c.key}" data-f-cat> ${c.name}<span class="n">${countBy('category', c.key)}</span></label>`).join('');
$('[data-f-brands]').innerHTML = BRANDS.map((b) => `<label class="check"><input type="checkbox" value="${esc(b)}" data-f-brand> ${esc(b)}<span class="n">${countBy('brand', b)}</span></label>`).join('');
const pminEl = $('[data-f="pmin"]'), pmaxEl = $('[data-f="pmax"]');
[pminEl, pmaxEl].forEach((el) => { el.min = PMIN; el.max = PMAX; });
pminEl.value = PMIN; pmaxEl.value = PMAX;
function syncRange() {
  let a = +pminEl.value, b = +pmaxEl.value;
  if (a > b - 2000) { if (document.activeElement === pminEl) a = b - 2000; else b = a + 2000; pminEl.value = a; pmaxEl.value = b; }
  F.pmin = a; F.pmax = b;
  const fill = $('[data-range-fill]');
  fill.style.left = ((a - PMIN) / (PMAX - PMIN)) * 100 + '%'; fill.style.right = (100 - ((b - PMIN) / (PMAX - PMIN)) * 100) + '%';
  $('[data-range-out]').textContent = `${lkr(a)} – ${lkr(b)}`;
  pminEl.setAttribute('aria-valuetext', lkr(a)); pmaxEl.setAttribute('aria-valuetext', lkr(b));
}
[pminEl, pmaxEl].forEach((el) => el.addEventListener('input', () => { syncRange(); renderShop(); }));
syncRange();
$('[data-filters]').addEventListener('change', (e) => {
  if (e.target.matches('[data-f-cat]')) F.cats = $$('[data-f-cat]:checked').map((x) => x.value);
  if (e.target.matches('[data-f-brand]')) F.brands = $$('[data-f-brand]:checked').map((x) => x.value);
  if (e.target.matches('[data-f="stock"]')) F.stock = e.target.checked;
  renderShop();
});
let qT; $('[data-q]').addEventListener('input', (e) => { clearTimeout(qT); qT = setTimeout(() => { F.q = e.target.value.trim(); renderShop(); }, 140); });
$('[data-sort]').addEventListener('change', (e) => { F.sort = e.target.value; renderShop(); });
function filtered() {
  const q = F.q.toLowerCase();
  let list = DATA.products.filter((p) =>
    (!q || `${p.brand} ${p.model} ${catName(p.category)} ${sizeOf(p)}`.toLowerCase().includes(q)) &&
    (!F.width || p.width === F.width) && (!F.profile || p.profile === F.profile) && (!F.rim || p.rim === F.rim) &&
    (!F.cats.length || F.cats.includes(p.category)) && (!F.brands.length || F.brands.includes(p.brand)) &&
    p.price >= F.pmin && p.price <= F.pmax && (!F.stock || p.stock === 'in-stock'));
  const name = (p) => `${p.brand} ${p.model} ${p.width}`;
  const s = { 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, 'name-asc': (a, b) => name(a).localeCompare(name(b), 'en', { numeric: true }), 'name-desc': (a, b) => name(b).localeCompare(name(a), 'en', { numeric: true }) }[F.sort];
  if (s) list = [...list].sort(s);
  return list;
}
const compare = new Set();
function renderShop() {
  const list = filtered();
  $('[data-plist]').innerHTML = list.map((p) => `<li class="prow">
    <div class="prow__img"><img src="${img(p, 1)}" alt="${esc(p.brand)} ${esc(p.model)} tyre, concept render" width="400" height="400" loading="lazy"></div>
    <div class="prow__main">
      <span class="prow__brand">${esc(p.brand)}</span>
      <h3 class="prow__name"><button type="button" data-pid="${p.id}">${esc(p.model)}</button></h3>
      <div class="prow__tags"><span class="pill">${catName(p.category)}</span>${stockPill(p)}${p.position ? `<span class="pill">${p.position}</span>` : ''}</div>
    </div>
    <div class="prow__size">${fullSize(p)}${p.xl ? ' XL' : ''}<small>${esc(p.season)} · ${LOAD_KG[loadNum(p.load)] || '—'} kg · ${SPEED_KMH[p.speed]} km/h</small></div>
    <div class="prow__buy">
      <span class="price">${lkr(p.price)} <small>/tyre · demo</small></span>
      <div class="prow__btns">
        <label class="cmp-toggle" data-cmp><input type="checkbox" data-cmp-id="${p.id}" ${compare.has(p.id) ? 'checked' : ''}><span>Compare</span></label>
        <button class="btn btn--accent btn--sm" type="button" data-pid="${p.id}" aria-label="Choose ${esc(p.brand)} ${esc(p.model)} ${sizeOf(p)}">Choose</button>
      </div>
    </div></li>`).join('');
  const n = list.length;
  $('[data-result-count]').textContent = `${n} of ${DATA.products.length} sample tyres`;
  $('[data-apply-n]').textContent = n;
  $('[data-empty]').hidden = n > 0;
  if (!n) $('[data-empty-hint]').textContent = F.q ? `Nothing matches “${F.q}”. Check the spelling or clear some filters.` : 'Try widening the price range or removing a size filter.';
  // active chips
  const chips = [];
  if (F.q) chips.push(['q', `“${F.q}”`]);
  if (F.width || F.profile || F.rim) chips.push(['size', `${F.width || '*'}/${F.profile || '*'} R${F.rim || '*'}`]);
  F.cats.forEach((c) => chips.push(['cat:' + c, catName(c)]));
  F.brands.forEach((b) => chips.push(['brand:' + b, b]));
  if (F.pmin > PMIN || F.pmax < PMAX) chips.push(['price', `${Math.round(F.pmin / 1000)}k–${Math.round(F.pmax / 1000)}k`]);
  if (F.stock) chips.push(['stock', 'In stock']);
  $('[data-active-chips]').innerHTML = chips.map(([k, t]) => `<button type="button" data-chip="${esc(k)}" aria-label="Remove filter ${esc(t)}">${esc(t)} <span aria-hidden="true">×</span></button>`).join('');
  const fn = $('[data-filter-n]'); fn.hidden = !chips.length; fn.textContent = chips.length;
}
$('[data-active-chips]').addEventListener('click', (e) => {
  const b = e.target.closest('[data-chip]'); if (!b) return;
  const k = b.dataset.chip;
  if (k === 'q') { F.q = ''; $('[data-q]').value = ''; }
  else if (k === 'size') { shopChain.set({}); Object.assign(F, { width: 0, profile: 0, rim: 0 }); }
  else if (k.startsWith('cat:')) { F.cats = F.cats.filter((c) => c !== k.slice(4)); syncChecks(); }
  else if (k.startsWith('brand:')) { F.brands = F.brands.filter((c) => c !== k.slice(6)); syncChecks(); }
  else if (k === 'price') { pminEl.value = PMIN; pmaxEl.value = PMAX; syncRange(); }
  else if (k === 'stock') { F.stock = false; $('[data-f="stock"]').checked = false; }
  renderShop();
});
function syncChecks() {
  $$('[data-f-cat]').forEach((x) => (x.checked = F.cats.includes(x.value)));
  $$('[data-f-brand]').forEach((x) => (x.checked = F.brands.includes(x.value)));
}
function clearFilters() {
  Object.assign(F, { q: '', width: 0, profile: 0, rim: 0, cats: [], brands: [], stock: false });
  $('[data-q]').value = ''; shopChain.set({}); pminEl.value = PMIN; pmaxEl.value = PMAX; syncRange(); syncChecks(); $('[data-f="stock"]').checked = false;
  renderShop();
}
$$('[data-clear-filters]').forEach((b) => b.addEventListener('click', clearFilters));
function applyShop(o) {
  clearFilters();
  if (o.width) { shopChain.set(o); Object.assign(F, shopChain.get()); }
  if (o.cats) F.cats = o.cats;
  if (o.brands) F.brands = o.brands;
  syncChecks(); renderShop();
  Overlay.stack.filter((s) => s.name === 'pd').forEach(() => Overlay.close('pd'));
  scrollToEl($('#shop'));
}
// mobile filter sheet
const filtersEl = $('[data-filters]'), filterBtn = $('[data-open-filters]');
filterBtn.addEventListener('click', () => {
  filtersEl.classList.add('is-on'); filterBtn.setAttribute('aria-expanded', 'true');
  const s = $('[data-scrim]'); s.hidden = false; void s.offsetWidth; s.classList.add('is-on');
  Overlay.stack.push({ name: 'filters', el: filtersEl, ret: filterBtn, scrim: true });
  document.body.classList.add('is-locked'); lenis && lenis.stop();
  setTimeout(() => $('.filters__close').focus(), 80);
});
function closeFilters() {
  if (!Overlay.isOpen('filters')) return;
  filtersEl.classList.remove('is-on'); filterBtn.setAttribute('aria-expanded', 'false');
  Overlay.stack = Overlay.stack.filter((s) => s.name !== 'filters');
  if (!Overlay.stack.some((x) => x.scrim)) { const sc = $('[data-scrim]'); sc.classList.remove('is-on'); setTimeout(() => (sc.hidden = true), 360); }
  if (!Overlay.stack.length) { document.body.classList.remove('is-locked'); lenis && lenis.start(); }
  filterBtn.focus({ preventScroll: true });
}
$$('[data-close-filters]').forEach((b) => b.addEventListener('click', closeFilters));

/* CTA mini finder */
const ctaChain = sizeChain($('[data-cta="width"]'), $('[data-cta="profile"]'), $('[data-cta="rim"]'), { any: true });
$('[data-cta-form]').addEventListener('submit', (e) => { e.preventDefault(); const v = ctaChain.get(); if (!v.width) { $('[data-cta="width"]').focus(); toast('Choose at least a width to search'); return; } applyShop(v); });

/* =========================================================
   COMPARE
   ========================================================= */
document.addEventListener('change', (e) => {
  const c = e.target.closest('[data-cmp-id]'); if (!c) return;
  const id = c.dataset.cmpId;
  if (c.checked) { if (compare.size >= 3) { c.checked = false; toast('Compare up to 3 tyres at a time'); return; } compare.add(id); } else compare.delete(id);
  renderTray();
});
function renderTray() {
  const tray = $('[data-compare-tray]');
  tray.hidden = !compare.size;
  $('[data-compare-items]').innerHTML = [...compare].map((id) => `<span>${esc(P[id].model)} ${sizeOf(P[id])}</span>`).join('');
  $('[data-open-compare]').textContent = `Compare (${compare.size})`;
  $$('[data-cmp-id]').forEach((x) => (x.checked = compare.has(x.dataset.cmpId)));
}
$('[data-clear-compare]').addEventListener('click', () => { compare.clear(); renderTray(); });
$('[data-open-compare]').addEventListener('click', () => {
  const ps = [...compare].map((id) => P[id]);
  const row = (h, f) => `<tr><th scope="row">${h}</th>${ps.map((p) => `<td>${f(p)}</td>`).join('')}</tr>`;
  $('[data-compare-body]').innerHTML = `<table class="cmp-table"><thead><tr><td></td>${ps.map((p) => `<th scope="col"><img src="${img(p, 1)}" alt="" width="110" height="110"><span class="prow__brand">${esc(p.brand)}</span><div style="font:800 26px/1 var(--f-display);text-transform:uppercase;margin-top:4px">${esc(p.model)}</div></th>`).join('')}</tr></thead><tbody>
    ${row('Size', (p) => `<span class="mono">${fullSize(p)}</span>`)}
    ${row('Category', (p) => catName(p.category))}
    ${row('Load', (p) => `${p.load} · ${LOAD_KG[loadNum(p.load)]} kg`)}
    ${row('Speed', (p) => `${p.speed} · ${SPEED_KMH[p.speed]} km/h`)}
    ${row('Season / use', (p) => `${esc(p.season)}. ${esc(p.use)}`)}
    ${row('Sample vehicles', (p) => p.fits.map((f) => CLASS_LABEL[f]).join(', '))}
    ${row('Availability', stockPill)}
    ${row('Demo price', (p) => `<b class="mono">${lkr(p.price)}</b> /tyre`)}
    ${row('', (p) => `<button class="btn btn--accent btn--sm" type="button" data-pid="${p.id}">Choose</button>`)}
  </tbody></table>`;
  Overlay.open('compare', $('[data-compare]'), { scrim: true });
});

/* =========================================================
   PRODUCT DRAWER
   ========================================================= */
function openProduct(id) {
  const p = P[id]; if (!p) return;
  if (Overlay.isOpen('compare')) Overlay.close('compare');
  let qty = p.category === 'motorcycle' ? 1 : 4;
  const kg = LOAD_KG[loadNum(p.load)];
  const body = $('[data-pd-body]');
  body.innerHTML = `
    <div class="pd__media">${stockPill(p)}<img src="${img(p)}" alt="${esc(p.brand)} ${esc(p.model)}, concept render of the tyre" width="800" height="800"></div>
    <div class="pd__body">
      <span class="pd__brand">${esc(p.brand)} · ${TIERS[p.brand]}</span>
      <h2 class="pd__name" id="pd-title" tabindex="-1" data-autofocus>${esc(p.model)}</h2>
      <p class="pd__size">${fullSize(p)}${p.xl ? ' XL' : ''}</p>
      <p class="pd__desc">${esc(p.description)}</p>
      <div class="pd__tags"><span class="pill">${catName(p.category)}</span><span class="pill">${esc(p.season)}</span>${p.xl ? '<span class="pill">XL reinforced</span>' : ''}${p.c ? '<span class="pill">C · commercial</span>' : ''}${p.position ? `<span class="pill">${p.position}</span>` : ''}</div>
      <table class="spec-table"><tbody>
        <tr><th scope="row">Width</th><td><b>${p.width} mm</b><span>Tread width, sidewall to sidewall</span></td></tr>
        <tr><th scope="row">Aspect ratio</th><td><b>${p.profile}%</b><span>Sidewall height as a share of width</span></td></tr>
        <tr><th scope="row">Rim</th><td><b>${p.rim}″</b><span>Radial construction (R)${p.c ? '. C means commercial-rated' : ''}</span></td></tr>
        <tr><th scope="row">Load index</th><td><b>${p.load}</b><span>${kg ? `Up to ${kg} kg per tyre${String(p.load).includes('/') ? ' (single fitment)' : ''}` : ''}</span></td></tr>
        <tr><th scope="row">Speed rating</th><td><b>${p.speed}</b><span>Rated up to ${SPEED_KMH[p.speed]} km/h</span></td></tr>
        <tr><th scope="row">Intended use</th><td>${esc(p.use)}</td></tr>
        <tr><th scope="row">Availability</th><td>${STOCK[p.stock][0]} <span>Sample status: demonstration data, not real stock</span></td></tr>
      </tbody></table>
      <p class="field__label">Listed for sample vehicle types</p>
      <div class="pd__fits">${p.fits.map((f) => `<span class="pill">${CLASS_LABEL[f]}</span>`).join('')}</div>
      <div class="qty-block">
        <div class="qty-block__top">
          <span class="qty-block__label" id="qty-lbl">Quantity</span>
          <div class="qty-chips" role="group" aria-labelledby="qty-lbl">
            ${[1, 2, 4].map((n) => `<button type="button" data-qset="${n}" aria-pressed="${n === qty}">${n === 1 ? 'Single' : n === 2 ? 'Pair' : 'Set of 4'}</button>`).join('')}
          </div>
          <div class="stepper"><button type="button" data-qd="-1" aria-label="Decrease quantity">−</button><output aria-live="polite" data-qout>${qty}</output><button type="button" data-qd="1" aria-label="Increase quantity">+</button></div>
        </div>
        <div class="qty-block__total"><span>${lkr(p.price)} × <span data-qx>${qty}</span></span><span class="price" data-qtotal>${lkr(p.price * qty)}</span></div>
        <button class="btn btn--accent btn--block" type="button" data-add>Add to cart</button>
        <div class="pd__secondary">
          <label class="cmp-toggle"><input type="checkbox" data-cmp-id="${p.id}" ${compare.has(p.id) ? 'checked' : ''}> Add to compare</label>
        </div>
      </div>
      <p class="fineprint">Demo price per tyre, excluding fitting. Before you buy, check size, load index and speed rating against your vehicle manufacturer's guidance.</p>
    </div>`;
  const upd = () => {
    $('[data-qout]', body).textContent = qty; $('[data-qx]', body).textContent = qty; $('[data-qtotal]', body).textContent = lkr(p.price * qty);
    $$('[data-qset]', body).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.qset === qty));
    $('[data-qd="-1"]', body).disabled = qty <= 1; $('[data-qd="1"]', body).disabled = qty >= 8;
  };
  body.onclick = (e) => {
    const s = e.target.closest('[data-qset]'); if (s) { qty = +s.dataset.qset; upd(); }
    const d = e.target.closest('[data-qd]'); if (d) { qty = Math.max(1, Math.min(8, qty + +d.dataset.qd)); upd(); }
    if (e.target.closest('[data-add]')) { Cart.add(p.id, qty); Overlay.close('pd'); toast(`Added ${qty} × ${p.brand} ${p.model} (${sizeOf(p)})`); }
  };
  upd();
  body.scrollTop = 0;
  Overlay.open('pd', $('[data-pd]'));
}

/* =========================================================
   CART DRAWER
   ========================================================= */
function openCart() { renderCart(); Overlay.open('cart', $('[data-cart]')); }
function renderCart() {
  const b = $('[data-cart-body]'), f = $('[data-cart-foot]');
  if (!Cart.items.length) {
    b.innerHTML = `<div class="cart-empty"><h3>Empty for now.</h3><p>Find tyres by size or sample vehicle, then add a pair or a set of four.</p><a class="btn btn--accent" href="#finder" data-close>Find your tyres</a></div>`;
    f.innerHTML = ''; f.hidden = true; return;
  }
  f.hidden = false;
  b.innerHTML = Cart.items.map(({ id, qty }) => { const p = P[id]; return `<div class="cart-line">
    <img src="${img(p, 1)}" alt="" width="76" height="76">
    <div><p class="cart-line__name">${esc(p.brand)} ${esc(p.model)}</p><p class="cart-line__meta">${fullSize(p)} · ${lkr(p.price)} each</p>
      <div class="stepper stepper--sm"><button type="button" data-cq="${id}" data-d="-1" aria-label="Decrease ${esc(p.model)} quantity" ${qty <= 1 ? 'disabled' : ''}>−</button><output aria-label="Quantity">${qty}</output><button type="button" data-cq="${id}" data-d="1" aria-label="Increase ${esc(p.model)} quantity" ${qty >= 8 ? 'disabled' : ''}>+</button></div></div>
    <div class="cart-line__right"><span class="cart-line__total">${lkr(p.price * qty)}</span><button class="link-btn" type="button" data-rm="${id}">Remove</button></div></div>`; }).join('');
  f.innerHTML = `<div class="sum-row"><span>Subtotal · ${Cart.count()} ${Cart.count() === 1 ? 'tyre' : 'tyres'}</span><b>${lkr(Cart.subtotal())}</b></div>
    <p class="fineprint">Demo prices. Delivery or fitting is chosen at checkout. No payment is taken.</p>
    <button class="btn btn--accent btn--block" type="button" data-checkout-open>Checkout · demo</button>`;
}
$('[data-cart]').addEventListener('click', (e) => {
  const q = e.target.closest('[data-cq]'); if (q) { const it = Cart.items.find((i) => i.id === q.dataset.cq); Cart.set(it.id, it.qty + +q.dataset.d); const nb = $(`[data-cq="${it.id}"][data-d="${q.dataset.d}"]`); nb && !nb.disabled && nb.focus(); }
  const r = e.target.closest('[data-rm]'); if (r) { const p = P[r.dataset.rm]; Cart.remove(r.dataset.rm); toast(`Removed ${p.model} from cart`); $('[data-cart] .drawer__head .icon-btn').focus(); }
  if (e.target.closest('[data-checkout-open]')) { Overlay.close('cart'); setTimeout(openCheckout, 120); }
  if (e.target.closest('a[data-close]')) Overlay.close('cart');
});

/* =========================================================
   CHECKOUT (demo)
   ========================================================= */
const STEPS = [['cart', 'Cart'], ['fulfil', 'Fitting'], ['appt', 'Appointment'], ['details', 'Details'], ['review', 'Review']];
const CO = { step: 0, fulfil: '', loc: 'north', date: '', slot: '', area: '', name: '', email: '', phone: '', notes: '', ack: false, ref: '' };
const coEl = $('[data-checkout]'), coStep = $('[data-co-step]');
function openCheckout() {
  if (!Cart.items.length) { toast('Your cart is empty'); return; }
  CO.step = 0; CO.ref = ''; renderCO(); Overlay.open('checkout', coEl, { scrim: false });
}
const coItems = () => (CO.ref ? CO.order : Cart.items);
const coSub = () => coItems().reduce((s, i) => s + P[i.id].price * i.qty, 0);
const coCount = () => coItems().reduce((s, i) => s + i.qty, 0);
const isFit = () => CO.fulfil === 'hub' || CO.fulfil === 'partner';
function serviceFee() { return CO.fulfil === 'delivery' ? DATA.fees.delivery : isFit() ? DATA.fees.fitting * coCount() : 0; }
function days() {
  const out = [], d = new Date(); d.setHours(0, 0, 0, 0);
  for (let i = 1; out.length < 14; i++) { const x = new Date(d); x.setDate(d.getDate() + i); out.push(x); }
  return out;
}
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const SLOT_TIMES = ['08:30', '09:30', '10:30', '11:30', '13:00', '14:00', '15:00', '16:00'];
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
function slotTaken(loc, date, t) { return hash(`${loc}|${date}|${t}`) < (loc === 'hub' ? .28 : .45); }
function fmtDate(s) { const d = new Date(s + 'T00:00'); return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); }
function locName() { return (DATA.workshops.find((w) => w.id === (CO.fulfil === 'hub' ? 'hub' : CO.loc)) || {}).name; }

function renderProgress() {
  $('[data-progress]').innerHTML = STEPS.map(([k, t], i) => {
    const label = k === 'appt' && CO.fulfil === 'delivery' ? 'Delivery' : t;
    const cls = CO.ref ? 'is-done' : i < CO.step ? 'is-done' : i === CO.step ? 'is-current' : '';
    return `<li class="${cls}" ${i === CO.step && !CO.ref ? 'aria-current="step"' : ''}><i>${i < CO.step || CO.ref ? '✓' : i + 1}</i>${label}</li>`;
  }).join('');
}
function renderSummary() {
  const fee = serviceFee();
  $('[data-co-summary]').innerHTML = `<h3>Order summary · demo</h3>
    <ul class="sum-items">${coItems().map(({ id, qty }) => `<li><span>${qty} × ${esc(P[id].brand)} ${esc(P[id].model)} <span class="mono" style="color:var(--ink-2)">${sizeOf(P[id])}</span></span><span>${lkr(P[id].price * qty)}</span></li>`).join('')}</ul>
    <div class="sum-row"><span>Tyres</span><b>${lkr(coSub())}</b></div>
    <div class="sum-row"><span>${CO.fulfil === 'delivery' ? 'Delivery (flat)' : isFit() ? `Fitting × ${coCount()}` : 'Delivery or fitting'}</span><b>${CO.fulfil ? lkr(fee) : '—'}</b></div>
    <div class="sum-row sum-row--total"><span>Demo total</span><b>${lkr(coSub() + fee)}</b></div>
    ${isFit() && CO.date && CO.slot ? `<p class="sum-appt"><strong>${esc(locName())}</strong><br>${fmtDate(CO.date)} · ${CO.slot}</p>` : ''}
    <p class="fineprint">Illustrative prices in LKR. Taxes aren't calculated. No payment is collected in this demo.</p>`;
}
function navHtml(next, back = true) {
  return `${back ? '<button class="btn btn--line" type="button" data-co-back>Back</button>' : '<span></span>'}<button class="btn btn--accent" type="button" data-co-next>${next}</button>`;
}
function renderCO(focus) {
  renderProgress(); renderSummary();
  const nav = $('[data-co-nav]');
  nav.hidden = false;
  if (CO.ref) {
    coStep.innerHTML = `<div class="done"><p class="co-label">Demo order created</p><h2 class="co-h" tabindex="-1" data-focus>Thank you, ${esc(CO.name.split(' ')[0])}.</h2>
      <p class="co-sub">This fictional order reference was generated in your browser. Nothing has been ordered, charged or booked.</p>
      <span class="done__ref">${CO.ref}</span>
      <ul><li>No payment was taken and no card details were requested.</li><li>No stock was reserved and no ${isFit() ? 'appointment was booked' : 'delivery was arranged'}.</li><li>No confirmation email is sent, because nothing leaves your browser.</li><li>A real store would need payment, stock, delivery and workshop-scheduling backends.</li></ul></div>`;
    nav.innerHTML = `<span></span><button class="btn btn--accent" type="button" data-co-finish>Back to the store</button>`;
    focusStep(); return;
  }
  const k = STEPS[CO.step][0];
  if (k === 'cart') {
    coStep.innerHTML = `<p class="co-label">Step 1 of 5</p><h2 class="co-h" tabindex="-1" data-focus>Your tyres</h2><p class="co-sub">Check sizes and quantities. Most cars need tyres in pairs on the same axle.</p>
      <ul class="co-lines">${Cart.items.map(({ id, qty }) => { const p = P[id]; return `<li class="co-line"><img src="${img(p, 1)}" alt="" width="84" height="84">
        <div><h3>${esc(p.brand)} ${esc(p.model)}</h3><p>${fullSize(p)} · ${lkr(p.price)} each</p><button class="link-btn" type="button" data-co-rm="${id}">Remove</button></div>
        <div class="stepper"><button type="button" data-co-q="${id}" data-d="-1" aria-label="Decrease quantity" ${qty <= 1 ? 'disabled' : ''}>−</button><output>${qty}</output><button type="button" data-co-q="${id}" data-d="1" aria-label="Increase quantity" ${qty >= 8 ? 'disabled' : ''}>+</button></div>
        <span class="co-line__total">${lkr(p.price * qty)}</span></li>`; }).join('')}</ul>`;
    nav.innerHTML = navHtml('Continue to fitting', false);
  }
  if (k === 'fulfil') {
    const opts = [['delivery', 'Tyres only, delivered', 'Delivered to you for fitting elsewhere. Demo delivery: nothing is dispatched.', `${lkr(DATA.fees.delivery)}<small>flat</small>`],
      ['hub', 'Professional fitting at the demo workshop', 'Fitting, balancing, new valves and old-tyre recycling at the main demo hub.', `${lkr(DATA.fees.fitting)}<small>per tyre</small>`],
      ['partner', 'Fitting appointment at a demo partner', 'The same demo service at a partner location you choose.', `${lkr(DATA.fees.fitting)}<small>per tyre</small>`]];
    coStep.innerHTML = `<p class="co-label">Step 2 of 5</p><h2 class="co-h" tabindex="-1" data-focus>Delivery or fitting?</h2><p class="co-sub">Choose how you'd like to receive your tyres.</p>
      <div data-err></div>
      <fieldset style="border:0;padding:0;margin:0"><legend class="sr-only">Fulfilment option</legend><div class="opt-list">${opts.map(([v, h, p, fee]) => `<label class="opt"><input type="radio" name="fulfil" value="${v}" ${CO.fulfil === v ? 'checked' : ''}><span><h3>${h}</h3><p>${p}</p></span><span class="opt__fee">${fee}</span></label>`).join('')}</div></fieldset>`;
    nav.innerHTML = navHtml('Continue');
  }
  if (k === 'appt') {
    if (CO.fulfil === 'delivery') {
      coStep.innerHTML = `<p class="co-label">Step 3 of 5</p><h2 class="co-h" tabindex="-1" data-focus>Delivery area</h2><p class="co-sub">For this demo we only ask for a town or area. Nothing is dispatched.</p><div data-err></div>
        <div class="co-form"><label class="field" data-fieldwrap="area"><span class="field__label">Town or area</span><input name="area" autocomplete="address-level2" value="${esc(CO.area)}" aria-describedby="area-err"><span class="field__err" id="area-err" hidden></span></label></div>
        <p class="co-note">Demo delivery estimate: not calculated. A real store would confirm delivery times against live stock and courier data.</p>`;
    } else {
      const ds = days();
      if (!CO.date) { const first = ds.find((d) => d.getDay() !== 0); CO.date = iso(first); }
      const loc = CO.fulfil === 'hub' ? 'hub' : CO.loc;
      coStep.innerHTML = `<p class="co-label">Step 3 of 5</p><h2 class="co-h" tabindex="-1" data-focus>Choose a slot</h2><p class="co-sub">Demo slots, not real availability. Fitting a set of four usually takes under an hour.</p><div data-err></div>
        ${CO.fulfil === 'partner' ? `<p class="co-label">Location</p><fieldset style="border:0;padding:0;margin:0"><legend class="sr-only">Demo location</legend><div class="loc-list">${DATA.workshops.filter((w) => w.id !== 'hub').map((w) => `<label class="loc"><input type="radio" name="loc" value="${w.id}" ${CO.loc === w.id ? 'checked' : ''}><span><strong>${esc(w.name)}</strong><span>${esc(w.detail)}</span></span></label>`).join('')}</div></fieldset>` : `<p class="co-note" style="margin:0 0 22px"><strong>${esc(DATA.workshops[0].name)}</strong>. ${esc(DATA.workshops[0].detail)}.</p>`}
        <p class="co-label" id="date-lbl">Date</p>
        <div class="dates" role="group" aria-labelledby="date-lbl">${ds.map((d) => { const s = iso(d), sun = d.getDay() === 0; return `<button type="button" class="date" data-date="${s}" aria-pressed="${CO.date === s}" ${sun ? 'disabled aria-label="' + fmtDate(s) + ', closed"' : `aria-label="${fmtDate(s)}"`}><span>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</span><b>${d.getDate()}</b><small>${sun ? 'Closed' : d.toLocaleDateString('en-GB', { month: 'short' })}</small></button>`; }).join('')}</div>
        <p class="co-label" id="slot-lbl">Time · ${fmtDate(CO.date)}</p>
        <div class="slots" role="group" aria-labelledby="slot-lbl">${SLOT_TIMES.map((t) => { const taken = slotTaken(loc, CO.date, t); return `<button type="button" class="slot" data-slot="${t}" aria-pressed="${CO.slot === t}" ${taken ? `disabled aria-label="${t}, unavailable"` : ''}>${t}</button>`; }).join('')}</div>
        <p class="slots-legend"><span>Struck-through slots are shown as taken for the demo.</span></p>`;
    }
    nav.innerHTML = navHtml('Continue to details');
  }
  if (k === 'details') {
    const f = (n, label, type, ac, extra = '') => `<label class="field" data-fieldwrap="${n}"><span class="field__label">${label}</span><input name="${n}" type="${type}" autocomplete="${ac}" value="${esc(CO[n])}" aria-describedby="${n}-err ${n}-hint" ${extra}><span class="field__err" id="${n}-err" hidden></span></label>`;
    coStep.innerHTML = `<p class="co-label">Step 4 of 5</p><h2 class="co-h" tabindex="-1" data-focus>Your details</h2><p class="co-sub">Used only to show your demo summary. Nothing is stored or sent.</p><div data-err></div>
      <form class="co-form" novalidate data-details>
        ${f('name', 'Full name', 'text', 'name')}
        <div class="field-row field-row--2">${f('email', 'Email', 'email', 'email', 'inputmode="email"')}${f('phone', 'Contact number', 'tel', 'tel', 'inputmode="tel"')}</div>
        <span class="field__hint" id="phone-hint">Sri Lankan format (e.g. 077 123 4567) or international with +country code.</span>
        <label class="field"><span class="field__label">Vehicle notes <small>(optional)</small></span><textarea name="notes" rows="3" placeholder="e.g. locking wheel nut key is in the glovebox">${esc(CO.notes)}</textarea></label>
      </form>`;
    nav.innerHTML = navHtml('Review order');
  }
  if (k === 'review') {
    coStep.innerHTML = `<p class="co-label">Step 5 of 5</p><h2 class="co-h" tabindex="-1" data-focus>Review</h2><p class="co-sub">Check everything before you create the demo order.</p><div data-err></div>
      <div class="review">
        <div class="review__block"><h3>Tyres <button type="button" data-goto="0">Edit</button></h3><ul>${Cart.items.map(({ id, qty }) => `<li><span>${qty} × ${esc(P[id].brand)} ${esc(P[id].model)} · ${fullSize(P[id])}</span><span>${lkr(P[id].price * qty)}</span></li>`).join('')}</ul></div>
        <div class="review__block"><h3>${CO.fulfil === 'delivery' ? 'Delivery' : 'Fitting'} <button type="button" data-goto="${CO.fulfil === 'delivery' ? 2 : 1}">Edit</button></h3>
          <p>${CO.fulfil === 'delivery' ? `Tyres only, delivered to <strong>${esc(CO.area)}</strong> (demo).` : `<strong>${esc(locName())}</strong><br>${fmtDate(CO.date)} at ${CO.slot} (demo slot)`}</p></div>
        <div class="review__block"><h3>Contact <button type="button" data-goto="3">Edit</button></h3><p>${esc(CO.name)}<br>${esc(CO.email)}<br>${esc(CO.phone)}${CO.notes ? `<br><span style="color:var(--ink-2)">${esc(CO.notes)}</span>` : ''}</p></div>
        <div class="review__block"><h3>Payment</h3><p>Not collected. This is a demonstration checkout with no payment step.</p></div>
        <label class="confirm-check" data-fieldwrap="ack"><input type="checkbox" name="ack" ${CO.ack ? 'checked' : ''} aria-describedby="ack-err"><span>I understand this is a demonstration: no order is placed, no payment is taken and no appointment is booked.<span class="field__err" id="ack-err" hidden></span></span></label>
      </div>`;
    nav.innerHTML = navHtml('Create demo order');
  }
  if (focus !== false) focusStep();
}
function focusStep() { setTimeout(() => { const h = $('[data-focus]', coStep); h && h.focus({ preventScroll: true }); $('.checkout__grid').scrollTop = 0; }, 30); }
function showErrors(errs) {
  const box = $('[data-err]', coStep);
  $$('[data-fieldwrap]', coStep).forEach((w) => { w.classList.remove('has-error'); const e = $('.field__err', w); if (e) e.hidden = true; const i = $('input,select', w); i && i.removeAttribute('aria-invalid'); });
  if (!errs.length) { if (box) box.innerHTML = ''; return true; }
  errs.forEach(([n, m]) => { const w = $(`[data-fieldwrap="${n}"]`, coStep); if (!w) return; w.classList.add('has-error'); const e = $('.field__err', w); if (e) { e.textContent = m; e.hidden = false; } const i = $('input,select', w); i && i.setAttribute('aria-invalid', 'true'); });
  if (box) { box.innerHTML = `<div class="err-summary" role="alert" tabindex="-1"><h3>There ${errs.length === 1 ? 'is a problem' : `are ${errs.length} problems`}</h3><ul>${errs.map(([n, m]) => `<li><a href="#" data-errto="${n}">${esc(m)}</a></li>`).join('')}</ul></div>`; $('.err-summary', box).focus(); }
  return false;
}
coStep.addEventListener('click', (e) => {
  const a = e.target.closest('[data-errto]');
  if (a) { e.preventDefault(); const t = $(`[name="${a.dataset.errto}"]`, coStep) || $(`[data-fieldwrap="${a.dataset.errto}"] button`, coStep); t && t.focus(); }
});
const validPhone = (v) => { const s = v.replace(/[\s\-().]/g, ''); return /^(?:\+94|0094|0)\d{9}$/.test(s) || /^\+\d{8,15}$/.test(s); };
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function validate() {
  const k = STEPS[CO.step][0], errs = [];
  if (k === 'cart' && !Cart.items.length) errs.push(['cart', 'Your cart is empty.']);
  if (k === 'fulfil' && !CO.fulfil) { $('[data-err]', coStep).innerHTML = '<div class="err-summary" role="alert" tabindex="-1"><h3>Choose an option</h3><p>Select delivery or one of the fitting options to continue.</p></div>'; $('.err-summary', coStep).focus(); return false; }
  if (k === 'appt') {
    if (CO.fulfil === 'delivery') { CO.area = $('[name="area"]', coStep).value.trim(); if (CO.area.length < 2) errs.push(['area', 'Enter a town or area for delivery.']); }
    else {
      if (!CO.slot) { $('[data-err]', coStep).innerHTML = '<div class="err-summary" role="alert" tabindex="-1"><h3>Choose a time slot</h3><p>Pick an available demo time for your fitting.</p></div>'; $('.err-summary', coStep).focus(); return false; }
    }
  }
  if (k === 'details') {
    ['name', 'email', 'phone', 'notes'].forEach((n) => (CO[n] = ($(`[name="${n}"]`, coStep).value || '').trim()));
    if (CO.name.length < 2 || !/\p{L}/u.test(CO.name)) errs.push(['name', 'Enter your full name.']);
    if (!CO.email) errs.push(['email', 'Enter your email address.']); else if (!validEmail(CO.email)) errs.push(['email', 'Enter an email address like name@example.com.']);
    if (!CO.phone) errs.push(['phone', 'Enter a contact number.']); else if (!validPhone(CO.phone)) errs.push(['phone', 'Enter a valid number, like 077 123 4567 or +44 20 7946 0000.']);
  }
  if (k === 'review') { CO.ack = $('[name="ack"]', coStep).checked; if (!CO.ack) errs.push(['ack', 'Confirm that you understand this is a demonstration.']); }
  return showErrors(errs);
}
coStep.addEventListener('change', (e) => {
  if (e.target.name === 'fulfil') { const prev = CO.fulfil; CO.fulfil = e.target.value; if (prev !== CO.fulfil) CO.slot = ''; renderSummary(); renderProgress(); $('[data-err]', coStep).innerHTML = ''; }
  if (e.target.name === 'loc') { CO.loc = e.target.value; CO.slot = ''; renderCO(false); $(`[name="loc"][value="${CO.loc}"]`, coStep).focus(); }
});
coStep.addEventListener('focusout', (e) => {
  const n = e.target.name; if (!['name', 'email', 'phone'].includes(n) || !e.target.value) return;
  const v = e.target.value.trim(), w = e.target.closest('[data-fieldwrap]'), er = $('.field__err', w);
  const msg = n === 'email' && !validEmail(v) ? 'Enter an email address like name@example.com.' : n === 'phone' && !validPhone(v) ? 'Enter a valid number, like 077 123 4567 or +44 20 7946 0000.' : n === 'name' && v.length < 2 ? 'Enter your full name.' : '';
  w.classList.toggle('has-error', !!msg); er.hidden = !msg; er.textContent = msg; msg ? e.target.setAttribute('aria-invalid', 'true') : e.target.removeAttribute('aria-invalid');
});
coEl.addEventListener('click', (e) => {
  const q = e.target.closest('[data-co-q]'); if (q) { const it = Cart.items.find((i) => i.id === q.dataset.coQ); Cart.set(it.id, it.qty + +q.dataset.d); renderCO(false); const nb = $(`[data-co-q="${it.id}"][data-d="${q.dataset.d}"]`, coStep); nb && !nb.disabled && nb.focus(); return; }
  const r = e.target.closest('[data-co-rm]'); if (r) { Cart.remove(r.dataset.coRm); if (!Cart.items.length) { Overlay.close('checkout'); toast('Cart is empty'); return; } renderCO(); return; }
  const d = e.target.closest('[data-date]'); if (d && !d.disabled) { CO.date = d.dataset.date; CO.slot = ''; renderCO(false); $(`[data-date="${CO.date}"]`, coStep).focus(); return; }
  const s = e.target.closest('[data-slot]'); if (s && !s.disabled) { CO.slot = s.dataset.slot; $$('[data-slot]', coStep).forEach((b) => b.setAttribute('aria-pressed', b === s)); renderSummary(); $('[data-err]', coStep).innerHTML = ''; return; }
  const g = e.target.closest('[data-goto]'); if (g) { CO.step = +g.dataset.goto; renderCO(); return; }
  if (e.target.closest('[data-co-back]')) { if (CO.step === 0) Overlay.close('checkout'); else { stashDetails(); CO.step--; renderCO(); } return; }
  if (e.target.closest('[data-co-next]')) {
    if (!validate()) return;
    if (CO.step === STEPS.length - 1) { CO.order = Cart.items.map((i) => ({ ...i })); CO.ref = makeRef(); Cart.clear(); renderCO(); return; }
    CO.step++; renderCO(); return;
  }
  if (e.target.closest('[data-co-finish]')) { Object.assign(CO, { fulfil: '', date: '', slot: '', ack: false, ref: '' }); Overlay.close('checkout'); scrollToEl($('#top')); }
});
function stashDetails() { if (STEPS[CO.step][0] === 'details') ['name', 'email', 'phone', 'notes'].forEach((n) => (CO[n] = ($(`[name="${n}"]`, coStep) || {}).value?.trim() ?? CO[n])); }
function makeRef() {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', d = new Date(); let r = '';
  const rnd = crypto.getRandomValues(new Uint32Array(4));
  rnd.forEach((n) => (r += a[n % a.length]));
  return `CMB-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${r}`;
}

/* =========================================================
   INIT (non-motion)
   ========================================================= */
Cart.load(); renderCartCount(); renderShop(); updatePreview();

/* =========================================================
   MOTION — GSAP, ScrollTrigger, Lenis
   ========================================================= */
function initMotion() {
  if (!window.gsap || !window.ScrollTrigger || reduced.matches) return;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('js-motion');

  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // HERO intro
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('[data-hero-bands] i', { scaleX: 0, duration: 1.3, stagger: { each: 0.06, from: 'end' }, ease: 'power4.inOut' })
    .from('.hero__media img', { scale: 1.12, duration: 2.2 }, 0)
    .from('.hero__title .line > span', { yPercent: 108, duration: 1.2, stagger: 0.09 }, 0.45)
    .from('[data-hero-fade]', { autoAlpha: 0, y: 20, duration: 1, stagger: 0.08 }, 0.85)
    .from('[data-hero-line]', { scaleX: 0, transformOrigin: 'left', duration: 1.6 }, 0.6);
  gsap.to('[data-hero-media]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__inner', { yPercent: -18, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('[data-hero-line]', { xPercent: -20, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // generic reveals
  gsap.utils.toArray('.finder__head, .style__head, .fit__head, .shop__head, .cats__head').forEach((el) =>
    gsap.from(el.children, { y: 40, autoAlpha: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } }));
  gsap.from('.finder__panel', { y: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.finder__panel', start: 'top 88%', once: true } });
  ScrollTrigger.batch('.fit-step, .fit__options li', { start: 'top 88%', once: true, onEnter: (b) => gsap.from(b, { y: 50, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'expo.out' }) });
  gsap.utils.toArray('.fit-step figure img').forEach((im) => gsap.fromTo(im, { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: im.closest('figure'), start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.from('.cta__title', { y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.cta', start: 'top 70%', once: true } });
  gsap.fromTo('.cta__media img', { scale: 1.15, xPercent: -4 }, { scale: 1, xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true } });

  // sequence frames (lazy)
  const canvas = $('[data-seq-canvas]'), ctx = canvas.getContext('2d');
  const frames = []; let loaded = false, lastF = -1;
  const loadFrames = () => { if (loaded) return; loaded = true; for (let i = 0; i < 48; i++) { const im = new Image(); im.decoding = 'async'; im.src = `assets/seq/seq-${String(i).padStart(2, '0')}.webp`; if (i === 6) im.onload = () => draw(6, true); frames.push(im); } };
  const draw = (f, force) => { f = Math.max(0, Math.min(47, f)); if (f === lastF && !force) return; const im = frames[f]; if (!im || !im.complete || !im.naturalWidth) return; lastF = f; ctx.clearRect(0, 0, 720, 720); ctx.drawImage(im, 0, 0, 720, 720); $('[data-seq-frame]').textContent = String(Math.round(f / 48 * 360)).padStart(3, '0'); };
  ScrollTrigger.create({ trigger: '.coll', start: 'top bottom+=800', once: true, onEnter: loadFrames });

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    // SIDEWALL pinned scrub
    const sw = $('[data-sidewall]'); sw.classList.add('is-scrub');
    const parts = $$('[data-size-parts] li'), codes = $$('[data-size-code] [data-part]');
    const setPart = (i) => { parts.forEach((li, k) => li.classList.toggle('on', k === i)); codes.forEach((c) => c.classList.toggle('on', +c.dataset.part === i)); };
    setPart(0);
    const st1 = ScrollTrigger.create({ trigger: '.sidewall__stage', start: 'top top', end: '+=240%', pin: true, scrub: true,
      onUpdate: (s) => setPart(Math.min(5, Math.floor(s.progress * 6))) });
    const sw1 = gsap.fromTo('[data-sidewall-img]', { scale: 1.18, rotate: -5 }, { scale: 1, rotate: 0, ease: 'none', scrollTrigger: { trigger: '.sidewall__stage', start: 'top top', end: '+=240%', scrub: true } });

    // CATEGORIES horizontal
    const cats = $('[data-cats]'); cats.classList.add('cats--pin');
    const track = $('[data-cats-track]');
    const dist = () => track.scrollWidth - innerWidth + parseFloat(getComputedStyle(cats.querySelector('.cats__viewport')).paddingLeft) * 2;
    const ht = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: cats, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    gsap.utils.toArray('.cat__photo').forEach((p) => gsap.fromTo(p, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: cats, start: 'top top', end: () => '+=' + dist(), scrub: true } }));

    // COLLECTIONS pinned sequence
    const coll = $('[data-coll]'); coll.classList.add('is-scrub');
    const items = $$('.coll-item');
    const setBrand = (i) => items.forEach((li, k) => li.classList.toggle('on', k === i));
    setBrand(0);
    const st3 = ScrollTrigger.create({ trigger: '.coll__stage', start: 'top top', end: '+=320%', pin: true, scrub: true,
      onEnter: loadFrames,
      onUpdate: (s) => { draw(Math.round(s.progress * 47)); setBrand(Math.min(items.length - 1, Math.floor(s.progress * items.length))); } });

    // ROAD pinned diagram
    const road = $('[data-road]'); road.classList.add('is-scrub');
    const steps = $$('[data-road-steps] li');
    const prog = document.createElement('div'); prog.className = 'road__progress'; prog.setAttribute('aria-hidden', 'true'); prog.innerHTML = steps.map(() => '<i></i>').join('');
    $('.road__steps').after(prog);
    const layers = $$('[data-tread-svg] .t-layer');
    layers.forEach((g) => $$('path, rect', g).forEach((el) => { const L = el.getTotalLength ? el.getTotalLength() : 1000; el.style.strokeDasharray = L; el.style.strokeDashoffset = L; el.dataset.len = L; }));
    const setStep = (i) => {
      steps.forEach((li, k) => li.classList.toggle('on', k === i));
      $$('i', prog).forEach((b, k) => b.classList.toggle('on', k <= i));
      layers.forEach((g, k) => $$('path, rect', g).forEach((el) => gsap.to(el, { strokeDashoffset: k <= i ? 0 : +el.dataset.len, opacity: k === i ? 1 : k < i ? 0.45 : 1, duration: 0.9, ease: 'power2.out', overwrite: true })));
    };
    setStep(0);
    let cur = 0;
    const st4 = ScrollTrigger.create({ trigger: '.road__stage', start: 'top top', end: '+=300%', pin: true, scrub: true,
      onUpdate: (s) => { const i = Math.min(4, Math.floor(s.progress * 5)); if (i !== cur) { cur = i; setStep(i); } } });

    return () => {
      sw.classList.remove('is-scrub'); cats.classList.remove('cats--pin'); coll.classList.remove('is-scrub'); road.classList.remove('is-scrub');
      prog.remove(); layers.forEach((g) => $$('path, rect', g).forEach((el) => { el.style.strokeDasharray = ''; el.style.strokeDashoffset = ''; el.style.opacity = ''; }));
      gsap.set(track, { x: 0 });
    };
  });
  mm.add('(max-width: 1023px)', () => {
    // Mobile: lighter, unpinned choreography
    gsap.utils.toArray('.size-parts li').forEach((li) => gsap.from(li, { x: -24, autoAlpha: 0, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 90%', once: true } }));
    gsap.fromTo('[data-sidewall-img]', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.sidewall', start: 'top bottom', end: 'center center', scrub: true } });
    ScrollTrigger.create({ trigger: '.coll__visual', start: 'top bottom', end: 'bottom top', onEnter: loadFrames, onUpdate: (s) => draw(Math.round(s.progress * 47)) });
    gsap.utils.toArray('.road__steps li').forEach((li) => gsap.from(li, { y: 30, autoAlpha: 0, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 90%', once: true } }));
    gsap.utils.toArray('.coll-item').forEach((li) => gsap.from(li, { y: 30, autoAlpha: 0, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 92%', once: true } }));
  });

  // refresh after fonts/images settle
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
}
initMotion();
reduced.addEventListener && reduced.addEventListener('change', () => location.reload());
