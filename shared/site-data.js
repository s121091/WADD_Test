/**
 * PawOne Unified Site Data Layer
 * Single Source of Truth for Products, Category Specs & Activities
 * 100% Offline / file:// Protocol Compatible
 */

(function () {
    window.PAWONE_DATA = window.PAWONE_DATA || {};

    // =========================================================================
    // 1. Unified Product Catalog (36 Items, All HKD Integers)
    // =========================================================================
    window.PAWONE_DATA.products = {
  "dog-1": {
    "id": "dog-1",
    "pet": "dog",
    "cat": "harnesses",
    "title": "Cushioned Dog Harness",
    "price": 380,
    "badge": "BESTSELLER",
    "desc": "Soft-stretch body with 3 leash link points",
    "mainImg": "img/dog-1.jpg",
    "specType": "wearable",
    "swatches": [
      {
        "hex": "#8c5a43",
        "name": "Saddle Terracotta",
        "img": "img/dog-1.jpg"
      },
      {
        "hex": "split",
        "name": "Sunburst & Ocean Split",
        "img": "img/dog-1-c1.jpg"
      },
      {
        "hex": "#d15668",
        "name": "Berry Rose",
        "img": "img/dog-1-c2.jpg"
      },
      {
        "hex": "#c9b4d8",
        "name": "Soft Lilac",
        "img": "img/dog-1-c3.jpg"
      },
      {
        "hex": "#C67D5A",
        "name": "Caramel Tan",
        "img": "img/dog-1-c4.jpg"
      },
      {
        "hex": "#2D4A43",
        "name": "Forest Pine",
        "img": "img/dog-1-c5.jpg"
      },
      {
        "hex": "#1B1B1B",
        "name": "Obsidian Black",
        "img": "img/dog-1-c6.jpg"
      },
      {
        "hex": "#7A8B7B",
        "name": "Sage Green",
        "img": "img/dog-1-c7.jpg"
      }
    ]
  },
  "dog-2": {
    "id": "dog-2",
    "pet": "dog",
    "cat": "walk-kits",
    "title": "Cushioned Harness + Hands-Free Rope Leash Walk Kit",
    "price": 760,
    "badge": "KIT & SAVE",
    "desc": "Includes Harness, Leash, and Poop Bag Carrier",
    "mainImg": "img/dog-2.jpg",
    "specType": "wearable",
    "swatches": [
      {
        "hex": "#8c5a43",
        "name": "Saddle Terracotta",
        "img": "img/dog-2.jpg"
      },
      {
        "hex": "#2d4a43",
        "name": "Forest Pine",
        "img": "img/dog-2-c1.jpg"
      },
      {
        "hex": "#111111",
        "name": "Obsidian Black",
        "img": "img/dog-2-c2.jpg"
      },
      {
        "hex": "#D15668",
        "name": "Berry Rose",
        "img": "img/dog-2-c3.jpg"
      },
      {
        "hex": "#C9B4D8",
        "name": "Soft Lilac",
        "img": "img/dog-2-c4.jpg"
      },
      {
        "hex": "#C67D5A",
        "name": "Caramel Tan",
        "img": "img/dog-2-c5.jpg"
      },
      {
        "hex": "#E09F3E",
        "name": "Honey Amber",
        "img": "img/dog-2-c6.jpg"
      },
      {
        "hex": "#5B7C99",
        "name": "Slate Blue",
        "img": "img/dog-2-c7.jpg"
      }
    ]
  },
  "dog-3": {
    "id": "dog-3",
    "pet": "dog",
    "cat": "furniture",
    "title": "Convertible Dog Travel Carrier",
    "price": 1150,
    "badge": "BACK IN STOCK",
    "desc": "Airline compliant, transforms into a canopy bed",
    "mainImg": "img/dog-3.jpg",
    "specType": "carrier",
    "swatches": [
      {
        "hex": "#111111",
        "name": "Obsidian Black",
        "img": "img/dog-3.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "48 x 28 x 28 cm",
        "fit": "Up to 7 kg / Frenchies & Terriers"
      },
      {
        "label": "Large",
        "size": "56 x 32 x 32 cm",
        "fit": "Up to 12 kg / Corgis & Spaniels"
      }
    ]
  },
  "dog-4": {
    "id": "dog-4",
    "pet": "dog",
    "cat": "walk-kits",
    "title": "Hands-Free Rope Dog Leash",
    "price": 380,
    "badge": null,
    "desc": "Weatherproof, durable, & adjustable length",
    "mainImg": "img/dog-4.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#d1e26b",
        "name": "Citron Lime",
        "img": "img/dog-4.jpg"
      },
      {
        "hex": "#8c5a43",
        "name": "Saddle Terracotta",
        "img": "img/dog-4-c1.jpg"
      },
      {
        "hex": "split",
        "name": "Sunburst & Ocean Split",
        "img": "img/dog-4-c2.jpg"
      },
      {
        "hex": "#c9b4d8",
        "name": "Soft Lilac",
        "img": "img/dog-4-c3.jpg"
      },
      {
        "hex": "#2D4A43",
        "name": "Forest Pine",
        "img": "img/dog-4-c4.jpg"
      },
      {
        "hex": "#1B1B1B",
        "name": "Obsidian Black",
        "img": "img/dog-4-c5.jpg"
      },
      {
        "hex": "#C67D5A",
        "name": "Caramel Tan",
        "img": "img/dog-4-c6.jpg"
      },
      {
        "hex": "#D15668",
        "name": "Berry Rose",
        "img": "img/dog-4-c7.jpg"
      },
      {
        "hex": "#E09F3E",
        "name": "Honey Amber",
        "img": "img/dog-4-c8.jpg"
      },
      {
        "hex": "#7A8B7B",
        "name": "Sage Green",
        "img": "img/dog-4-c9.jpg"
      }
    ]
  },
  "dog-5": {
    "id": "dog-5",
    "pet": "dog",
    "cat": "harnesses",
    "title": "Everyday Padded Dog Collar",
    "price": 270,
    "badge": null,
    "desc": "Water-resistant vegan leather with brass D-ring",
    "mainImg": "img/dog-5.jpg",
    "specType": "wearable",
    "swatches": [
      {
        "hex": "#c89d7c",
        "name": "Caramel Tan",
        "img": "img/dog-5.jpg"
      },
      {
        "hex": "#3d312a",
        "name": "Espresso Brown",
        "img": "img/dog-5-c1.jpg"
      },
      {
        "hex": "#6b8e78",
        "name": "Sage Green",
        "img": "img/dog-5-c2.jpg"
      },
      {
        "hex": "#8C5A43",
        "name": "Saddle Terracotta",
        "img": "img/dog-5-c3.jpg"
      },
      {
        "hex": "#1B1B1B",
        "name": "Obsidian Black",
        "img": "img/dog-5-c4.jpg"
      },
      {
        "hex": "#D15668",
        "name": "Berry Rose",
        "img": "img/dog-5-c5.jpg"
      }
    ]
  },
  "dog-6": {
    "id": "dog-6",
    "pet": "dog",
    "cat": "furniture",
    "title": "Orthopedic Memory Foam Dog Bed",
    "price": 990,
    "badge": "STAFF PICK",
    "desc": "Removable washable bouclé bolster cover",
    "mainImg": "img/dog-6.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#e4d6c5",
        "name": "Oatmeal Bouclé",
        "img": "img/dog-6.jpg"
      },
      {
        "hex": "#7a685d",
        "name": "Driftwood Grey",
        "img": "img/dog-6-c1.jpg"
      },
      {
        "hex": "#4a5568",
        "name": "Slate Blue",
        "img": "img/dog-6-c2.jpg"
      },
      {
        "hex": "#8C5A43",
        "name": "Saddle Terracotta",
        "img": "img/dog-6-c3.jpg"
      },
      {
        "hex": "#3A342F",
        "name": "Espresso Brown",
        "img": "img/dog-6-c4.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Medium",
        "size": "75 x 50 x 12 cm",
        "fit": "Up to 15 kg"
      },
      {
        "label": "Large",
        "size": "100 x 70 x 15 cm",
        "fit": "Up to 32 kg"
      }
    ]
  },
  "dog-7": {
    "id": "dog-7",
    "pet": "dog",
    "cat": "furniture",
    "title": "Non-Slip Ceramic Slow Feeder Dog Bowl",
    "price": 280,
    "badge": null,
    "desc": "Ergonomic ridge pattern promotes healthy digestion",
    "mainImg": "img/dog-7.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#f4ece1",
        "name": "Warm Cream",
        "img": "img/dog-7.jpg"
      }
    ]
  },
  "dog-8": {
    "id": "dog-8",
    "pet": "dog",
    "cat": "walk-kits",
    "title": "Interactive Chew & Tug Rope Toy",
    "price": 170,
    "badge": null,
    "desc": "100% natural cotton fibers that floss teeth gently",
    "mainImg": "img/dog-8.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#e89f54",
        "name": "Honey Amber",
        "img": "img/dog-8.jpg"
      }
    ]
  },
  "dog-9": {
    "id": "dog-9",
    "pet": "dog",
    "cat": "harnesses",
    "title": "Cozy Knit Winter Dog Sweater",
    "price": 330,
    "badge": "SEASONAL",
    "desc": "Breathable thermal weave with keyhole leash slot",
    "mainImg": "img/dog-9.jpg",
    "specType": "wearable",
    "swatches": [
      {
        "hex": "#d15668",
        "name": "Berry Rose",
        "img": "img/dog-9.jpg"
      },
      {
        "hex": "#4a90e2",
        "name": "Sky Cobalt",
        "img": "img/dog-9-c1.jpg"
      },
      {
        "hex": "#e4d6c5",
        "name": "Oatmeal Bouclé",
        "img": "img/dog-9-c2.jpg"
      },
      {
        "hex": "#C67D5A",
        "name": "Caramel Tan",
        "img": "img/dog-9-c3.jpg"
      },
      {
        "hex": "#7A8B7B",
        "name": "Sage Green",
        "img": "img/dog-9-c4.jpg"
      },
      {
        "hex": "#D8B26E",
        "name": "Mustard Gold",
        "img": "img/dog-9-c5.jpg"
      }
    ]
  },
  "dog-10": {
    "id": "dog-10",
    "pet": "dog",
    "cat": "boop-bags",
    "title": "Clip-On Boop Bag Dispenser & Treat Pouch",
    "price": 200,
    "badge": null,
    "desc": "Includes 60 compostable plant-based boop bags",
    "mainImg": "img/dog-10.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#6b8e78",
        "name": "Sage Green",
        "img": "img/dog-10.jpg"
      },
      {
        "hex": "#d96b43",
        "name": "Canyon Clay",
        "img": "img/dog-10-c1.jpg"
      },
      {
        "hex": "#111111",
        "name": "Obsidian Black",
        "img": "img/dog-10-c2.jpg"
      },
      {
        "hex": "#8C5A43",
        "name": "Saddle Terracotta",
        "img": "img/dog-10-c3.jpg"
      },
      {
        "hex": "#D15668",
        "name": "Berry Rose",
        "img": "img/dog-10-c4.jpg"
      },
      {
        "hex": "#C9B4D8",
        "name": "Soft Lilac",
        "img": "img/dog-10-c5.jpg"
      },
      {
        "hex": "#5B7C99",
        "name": "Slate Blue",
        "img": "img/dog-10-c6.jpg"
      }
    ]
  },
  "dog-11": {
    "id": "dog-11",
    "pet": "dog",
    "cat": "boop-bags",
    "title": "Bamboo Deshedding & Grooming Brush Set",
    "price": 300,
    "badge": null,
    "desc": "Dual-sided rounded pins for tangle-free coats",
    "mainImg": "img/dog-11.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#d99b66",
        "name": "Natural Bamboo",
        "img": "img/dog-11.jpg"
      }
    ]
  },
  "dog-12": {
    "id": "dog-12",
    "pet": "dog",
    "cat": "furniture",
    "title": "Foldable Travel & Home Dog Crate",
    "price": 1290,
    "badge": "BESTSELLER",
    "desc": "Heavy-duty ventilated frame with plush mat",
    "mainImg": "img/dog-12.jpg",
    "specType": "carrier",
    "swatches": [
      {
        "hex": "#2d3748",
        "name": "Charcoal Slate",
        "img": "img/dog-12.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Medium (30\")",
        "size": "76 x 48 x 53 cm",
        "fit": "Up to 18 kg"
      },
      {
        "label": "Large (36\")",
        "size": "91 x 58 x 64 cm",
        "fit": "Up to 32 kg"
      }
    ]
  },
  "cat-1": {
    "id": "cat-1",
    "pet": "cat",
    "cat": "harnesses",
    "title": "Escape-Proof Mesh Cat Harness",
    "price": 300,
    "badge": "BESTSELLER",
    "desc": "Ultra-lightweight wrap with reflective trim",
    "mainImg": "img/cat-1.jpg",
    "specType": "wearable",
    "swatches": [
      {
        "hex": "#d94625",
        "name": "Coral Vermilion",
        "img": "img/cat-1.jpg"
      },
      {
        "hex": "#2d264b",
        "name": "Midnight Plum",
        "img": "img/cat-1-c1.jpg"
      },
      {
        "hex": "#6b8e78",
        "name": "Sage Green",
        "img": "img/cat-1-c2.jpg"
      },
      {
        "hex": "#8C5A43",
        "name": "Saddle Terracotta",
        "img": "img/cat-1-c3.jpg"
      },
      {
        "hex": "#C9B4D8",
        "name": "Soft Lilac",
        "img": "img/cat-1-c4.jpg"
      },
      {
        "hex": "#1B1B1B",
        "name": "Obsidian Black",
        "img": "img/cat-1-c5.jpg"
      }
    ]
  },
  "cat-2": {
    "id": "cat-2",
    "pet": "cat",
    "cat": "walk-kits",
    "title": "Featherlight Bungee Cat Leash & Walk Kit",
    "price": 440,
    "badge": "KIT & SAVE",
    "desc": "Shock-absorbing elastic lead for outdoor exploring",
    "mainImg": "img/cat-2.jpg",
    "specType": "wearable",
    "swatches": [
      {
        "hex": "#6b8e78",
        "name": "Sage Green",
        "img": "img/cat-2.jpg"
      },
      {
        "hex": "#e89f54",
        "name": "Honey Amber",
        "img": "img/cat-2-c1.jpg"
      },
      {
        "hex": "#c9b4d8",
        "name": "Soft Lilac",
        "img": "img/cat-2-c2.jpg"
      },
      {
        "hex": "#C96868",
        "name": "Coral Vermilion",
        "img": "img/cat-2-c3.jpg"
      },
      {
        "hex": "#4A3B52",
        "name": "Midnight Plum",
        "img": "img/cat-2-c4.jpg"
      }
    ]
  },
  "cat-3": {
    "id": "cat-3",
    "pet": "cat",
    "cat": "furniture",
    "title": "Multi-Level Wooden Cat Tree Condo",
    "price": 1230,
    "badge": "DESIGN AWARD",
    "desc": "Solid birch perches with removable Sherpa pads",
    "mainImg": "img/cat-3.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#e4d6c5",
        "name": "Oatmeal Bouclé",
        "img": "img/cat-3.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard (3-Tier)",
        "size": "60 x 48 x 135 cm",
        "fit": "Single or duo cat homes"
      },
      {
        "label": "Deluxe (4-Tier)",
        "size": "75 x 55 x 168 cm",
        "fit": "Multi-cat families"
      }
    ]
  },
  "cat-4": {
    "id": "cat-4",
    "pet": "cat",
    "cat": "furniture",
    "title": "Natural Sisal Cat Scratching Post",
    "price": 410,
    "badge": null,
    "desc": "Extra-tall weighted base protects your sofa",
    "mainImg": "img/cat-4.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#d99b66",
        "name": "Natural Bamboo",
        "img": "img/cat-4.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "40 x 40 x 75 cm",
        "fit": "Full vertical stretch"
      }
    ]
  },
  "cat-5": {
    "id": "cat-5",
    "pet": "cat",
    "cat": "boop-bags",
    "title": "Top-Entry Odor-Control Litter Box & Scoop Kit",
    "price": 690,
    "badge": "ODOR FREE",
    "desc": "Swivel lid traps litter tracking with charcoal filter",
    "mainImg": "img/cat-5.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#ffffff",
        "name": "Pure Ceramic White",
        "img": "img/cat-5.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "52 x 41 x 39 cm",
        "fit": "Up to 8 kg"
      }
    ]
  },
  "cat-6": {
    "id": "cat-6",
    "pet": "cat",
    "cat": "furniture",
    "title": "Whisper-Quiet Ceramic Water Fountain",
    "price": 510,
    "badge": "FILTER INCLUDED",
    "desc": "Triple-filtration circulating stream encourages hydration",
    "mainImg": "img/cat-6.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#6b8e78",
        "name": "Sage Green",
        "img": "img/cat-6.jpg"
      }
    ]
  },
  "cat-7": {
    "id": "cat-7",
    "pet": "cat",
    "cat": "furniture",
    "title": "Plush Calming Donut Cat Bed",
    "price": 420,
    "badge": "ULTRA SOFT",
    "desc": "Deep vegan-fur bolster supports curled sleeping",
    "mainImg": "img/cat-7.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#f4c3a9",
        "name": "Blush Peach",
        "img": "img/cat-7.jpg"
      },
      {
        "hex": "#e1defa",
        "name": "Lavender Mist",
        "img": "img/cat-7-c1.jpg"
      },
      {
        "hex": "#7a685d",
        "name": "Driftwood Grey",
        "img": "img/cat-7-c2.jpg"
      },
      {
        "hex": "#EAE4DC",
        "name": "Oatmeal Bouclé",
        "img": "img/cat-7-c3.jpg"
      },
      {
        "hex": "#7A8B7B",
        "name": "Sage Green",
        "img": "img/cat-7-c4.jpg"
      },
      {
        "hex": "#8C5A43",
        "name": "Saddle Terracotta",
        "img": "img/cat-7-c5.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Medium (50cm)",
        "size": "50 x 50 x 18 cm",
        "fit": "Up to 5 kg"
      },
      {
        "label": "Large (60cm)",
        "size": "60 x 60 x 20 cm",
        "fit": "Up to 9 kg"
      }
    ]
  },
  "cat-8": {
    "id": "cat-8",
    "pet": "cat",
    "cat": "walk-kits",
    "title": "Expandable Breathable Cat Travel Carrier",
    "price": 920,
    "badge": "AIRLINE READY",
    "desc": "Fleece-lined interior with 360° mesh ventilation",
    "mainImg": "img/cat-8.jpg",
    "specType": "carrier",
    "swatches": [
      {
        "hex": "#d96b43",
        "name": "Canyon Clay",
        "img": "img/cat-8.jpg"
      },
      {
        "hex": "#2d3748",
        "name": "Charcoal Slate",
        "img": "img/cat-8-c1.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "46 x 28 x 28 cm",
        "fit": "Airline compliant, up to 7 kg"
      },
      {
        "label": "Expandable Pro",
        "size": "46 x 52 x 28 cm",
        "fit": "With fold-out patio, up to 8 kg"
      }
    ]
  },
  "cat-9": {
    "id": "cat-9",
    "pet": "cat",
    "cat": "walk-kits",
    "title": "Organic Catnip Mouse & Teaser Toy Set",
    "price": 150,
    "badge": "ORGANIC",
    "desc": "Refillable North American catnip plush prey trio",
    "mainImg": "img/cat-9.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#e89f54",
        "name": "Honey Amber",
        "img": "img/cat-9.jpg"
      },
      {
        "hex": "#6b8e78",
        "name": "Sage Green",
        "img": "img/cat-9-c1.jpg"
      }
    ]
  },
  "cat-10": {
    "id": "cat-10",
    "pet": "cat",
    "cat": "furniture",
    "title": "Collapsible Crinkle Hideaway Cat Tunnel",
    "price": 270,
    "badge": null,
    "desc": "Peek-a-boo cutout with hanging plush ball",
    "mainImg": "img/cat-10.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#c89d7c",
        "name": "Caramel Tan",
        "img": "img/cat-10.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard (3-Way)",
        "size": "80 x 25 cm per arm",
        "fit": "All cat sizes"
      }
    ]
  },
  "cat-11": {
    "id": "cat-11",
    "pet": "cat",
    "cat": "furniture",
    "title": "Whisker-Friendly Tilted Ceramic Cat Bowl",
    "price": 230,
    "badge": "WHISKER SAFE",
    "desc": "15° elevated angle reduces neck strain & reflux",
    "mainImg": "img/cat-11.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#fffdf9",
        "name": "Ivory Glaze",
        "img": "img/cat-11.jpg"
      }
    ]
  },
  "cat-12": {
    "id": "cat-12",
    "pet": "cat",
    "cat": "boop-bags",
    "title": "Self-Cleaning Slicker Cat Grooming Brush",
    "price": 190,
    "badge": null,
    "desc": "One-click hair release button prevents hairballs",
    "mainImg": "img/cat-12.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#e1defa",
        "name": "Lavender Mist",
        "img": "img/cat-12.jpg"
      },
      {
        "hex": "#d96b43",
        "name": "Canyon Clay",
        "img": "img/cat-12-c1.jpg"
      }
    ]
  },
  "exo-1": {
    "id": "exo-1",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Bioactive Glass Reptile Terrarium Tank",
    "price": 1580,
    "badge": "BIOACTIVE READY",
    "desc": "Front-opening dual doors with lock & top mesh screen",
    "mainImg": "img/exo-1.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#111111",
        "name": "Obsidian Black",
        "img": "img/exo-1.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "60 x 45 x 45 cm",
        "fit": "Geckos & juvenile dragons"
      },
      {
        "label": "Large",
        "size": "90 x 45 x 60 cm",
        "fit": "Adult bearded dragons & pythons"
      }
    ]
  },
  "exo-2": {
    "id": "exo-2",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Silent Birch Wooden Hamster Exercise Wheel",
    "price": 280,
    "badge": "WHISPER QUIET",
    "desc": "33cm ergonomic spine-safe diameter with cork track",
    "mainImg": "img/exo-2.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#d99b66",
        "name": "Natural Bamboo",
        "img": "img/exo-2.jpg"
      }
    ]
  },
  "exo-3": {
    "id": "exo-3",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Spacious Wrought-Iron Parrot Flight Cage",
    "price": 1640,
    "badge": "HEAVY DUTY",
    "desc": "Non-toxic powder coat with playtop & rolling stand",
    "mainImg": "img/exo-3.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#2d3748",
        "name": "Charcoal Slate",
        "img": "img/exo-3.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Medium",
        "size": "65 x 45 x 90 cm",
        "fit": "Conures, cockatiels, budgies"
      },
      {
        "label": "Large",
        "size": "82 x 54 x 150 cm",
        "fit": "Greys, amazons, senegals"
      }
    ]
  },
  "exo-4": {
    "id": "exo-4",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Two-Story Cedar Rabbit & Guinea Pig Hutch",
    "price": 1310,
    "badge": "WEATHERPROOF",
    "desc": "Weatherproof pitched roof with non-slip ramp & tray",
    "mainImg": "img/exo-4.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#8c5a43",
        "name": "Saddle Terracotta",
        "img": "img/exo-4.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "100 x 50 x 85 cm",
        "fit": "Guinea pigs & dwarf rabbits"
      },
      {
        "label": "Large",
        "size": "120 x 60 x 100 cm",
        "fit": "Pairs of lop rabbits"
      }
    ]
  },
  "exo-5": {
    "id": "exo-5",
    "pet": "exotic",
    "cat": "harnesses",
    "title": "Adjustable Small Pet Figure-8 Harness & Leash",
    "price": 200,
    "badge": "ESCAPE PROOF",
    "desc": "Soft braided paracord for ferrets, bunnies & beardies",
    "mainImg": "img/exo-5.jpg",
    "specType": "wearable",
    "swatches": [
      {
        "hex": "#d96b43",
        "name": "Canyon Clay",
        "img": "img/exo-5.jpg"
      },
      {
        "hex": "#6b8e78",
        "name": "Sage Green",
        "img": "img/exo-5-c1.jpg"
      },
      {
        "hex": "#e1defa",
        "name": "Lavender Mist",
        "img": "img/exo-5-c2.jpg"
      },
      {
        "hex": "#E09F3E",
        "name": "Honey Amber",
        "img": "img/exo-5-c3.jpg"
      },
      {
        "hex": "#C9B4D8",
        "name": "Soft Lilac",
        "img": "img/exo-5-c4.jpg"
      },
      {
        "hex": "#1B1B1B",
        "name": "Obsidian Black",
        "img": "img/exo-5-c5.jpg"
      }
    ]
  },
  "exo-6": {
    "id": "exo-6",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Full-Spectrum Reptile UVB & Basking Lamp Kit",
    "price": 450,
    "badge": "UVB TESTED",
    "desc": "Dual ceramic dome fixture supports calcium absorption",
    "mainImg": "img/exo-6.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#111111",
        "name": "Obsidian Black",
        "img": "img/exo-6.jpg"
      }
    ]
  },
  "exo-7": {
    "id": "exo-7",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Natural Slate Reptile Basking & Hideout Cave",
    "price": 250,
    "badge": "HEAT ABSORBING",
    "desc": "Retains gentle warmth & humid shedding microclimate",
    "mainImg": "img/exo-7.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#7a685d",
        "name": "Driftwood Grey",
        "img": "img/exo-7.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Medium",
        "size": "22 x 16 x 8 cm",
        "fit": "Leopard geckos & juvenile monitors"
      },
      {
        "label": "Large",
        "size": "30 x 22 x 12 cm",
        "fit": "Adult bearded dragons & tortoises"
      }
    ]
  },
  "exo-8": {
    "id": "exo-8",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Natural Java Wood Parrot Climbing Perch",
    "price": 340,
    "badge": "SUSTAINABLE",
    "desc": "Sustainably harvested coffee wood exercises bird feet",
    "mainImg": "img/exo-8.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#8c5a43",
        "name": "Saddle Terracotta",
        "img": "img/exo-8.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Medium",
        "size": "45 cm span",
        "fit": "Medium hookbills"
      },
      {
        "label": "Large",
        "size": "65 cm span",
        "fit": "Large parrots"
      }
    ]
  },
  "exo-9": {
    "id": "exo-9",
    "pet": "exotic",
    "cat": "boop-bags",
    "title": "Volcanic Pumice Chinchilla Dust Bath House",
    "price": 300,
    "badge": "DUST SHIELD",
    "desc": "Enclosed acrylic spa hood prevents dust clouds",
    "mainImg": "img/exo-9.jpg",
    "specType": "habitat",
    "swatches": [
      {
        "hex": "#e1defa",
        "name": "Lavender Mist",
        "img": "img/exo-9.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "28 x 18 x 18 cm",
        "fit": "Chinchillas, degus & hamsters"
      }
    ]
  },
  "exo-10": {
    "id": "exo-10",
    "pet": "exotic",
    "cat": "walk-kits",
    "title": "Quilted Fleece Hedgehog & Glider Snuggle Sack",
    "price": 190,
    "badge": "WARM POCKET",
    "desc": "No-loose-thread anti-pill lining keeps tiny claws safe",
    "mainImg": "img/exo-10.jpg",
    "specType": "carrier",
    "swatches": [
      {
        "hex": "#fad2c3",
        "name": "Coral Blossom",
        "img": "img/exo-10.jpg"
      },
      {
        "hex": "#fde6a8",
        "name": "Buttercup Honey",
        "img": "img/exo-10-c1.jpg"
      },
      {
        "hex": "#cbe8d6",
        "name": "Mint Celadon",
        "img": "img/exo-10-c2.jpg"
      },
      {
        "hex": "#C9B4D8",
        "name": "Lavender Mist",
        "img": "img/exo-10-c3.jpg"
      },
      {
        "hex": "#EAE4DC",
        "name": "Oatmeal Bouclé",
        "img": "img/exo-10-c4.jpg"
      }
    ],
    "dimensions": [
      {
        "label": "Standard",
        "size": "24 x 20 cm",
        "fit": "Hedgehogs, sugar gliders, rats"
      }
    ]
  },
  "exo-11": {
    "id": "exo-11",
    "pet": "exotic",
    "cat": "boop-bags",
    "title": "Wooden Timothy Hay Rack & Ceramic Bowl Station",
    "price": 330,
    "badge": "ANTI SCATTER",
    "desc": "Keeps hay clean & dry off the enclosure floor",
    "mainImg": "img/exo-11.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#d99b66",
        "name": "Natural Bamboo",
        "img": "img/exo-11.jpg"
      }
    ]
  },
  "exo-12": {
    "id": "exo-12",
    "pet": "exotic",
    "cat": "furniture",
    "title": "Low-Entry Rock Tortoise Soaking & Feeding Dish",
    "price": 270,
    "badge": "NON SLIP RAMP",
    "desc": "Textured non-slip ramp for safe hydration & shell soaking",
    "mainImg": "img/exo-12.jpg",
    "specType": "accessory",
    "swatches": [
      {
        "hex": "#7a685d",
        "name": "Driftwood Grey",
        "img": "img/exo-12.jpg"
      }
    ]
  }
};

    // =========================================================================
    // 2. Category & Pet Specific Content (Features, Materials & Reviews)
    // =========================================================================
    window.PAWONE_DATA.categorySpecs = {
  "dog_harnesses": {
    "features": [
      {
        "num": "01",
        "title": "Three Leash Link Points",
        "desc": "Front-clip D-ring for directional steering; dual rear clips for relaxed neighborhood strolls."
      },
      {
        "num": "02",
        "title": "Cushioned Y-Chassis",
        "desc": "Distributes pull force evenly across the breastbone to safeguard delicate canine tracheas."
      },
      {
        "num": "03",
        "title": "Aerospace-Grade Dual Buckles",
        "desc": "Reinforced lightweight alloy hardware tested to withstand over 450 lbs of pull tension."
      },
      {
        "num": "04",
        "title": "Odor-Resistant Technical Weave",
        "desc": "Wipes clean in seconds with cold water; fast-drying bonded technical polyester."
      }
    ],
    "materialsCare": {
      "materials": "Body: 100% post-consumer recycled soft-stretch polyester. Hardware: Anodized aluminum & zinc alloy. Webbing: High-tensile woven nylon.",
      "care": "Hand wash with mild pet-safe detergent in cold water. Air dry flat away from direct sunlight. Do not machine tumble dry or bleach."
    },
    "reviews": [
      {
        "name": "Evelyn C.",
        "hasPhoto": true,
        "photoImg": "img/dog-1.jpg",
        "verified": true,
        "petMeta": "French Bulldog · 12 kg · Size M",
        "stars": 5,
        "headline": "Instant walking upgrade",
        "text": "The front D-ring eliminated pulling on our first walk along the harbor. Soft edges mean zero underarm chafing.",
        "helpful": 24,
        "date": "1 week ago"
      },
      {
        "name": "Marcus K.",
        "verified": true,
        "petMeta": "Golden Retriever · 28 kg · Size L",
        "stars": 5,
        "headline": "Clean silhouette and incredibly tough",
        "text": "The terracotta colorway looks stunning in natural light. Double buckles make morning prep effortless.",
        "helpful": 18,
        "date": "3 weeks ago"
      },
      {
        "name": "Sophie L.",
        "verified": true,
        "petMeta": "Shiba Inu · 10 kg · Size M",
        "stars": 5,
        "headline": "Truly escape-proof",
        "text": "My Shiba is a master at backing out of standard harnesses. The anatomical fit here makes slipping out impossible.",
        "helpful": 15,
        "date": "1 month ago"
      }
    ]
  },
  "dog_walk-kits": {
    "features": [
      {
        "num": "01",
        "title": "Synchronized Walking Gear",
        "desc": "Color-matched cushioned harness, hands-free climbing rope leash, and waste dispenser."
      },
      {
        "num": "02",
        "title": "Hands-Free Multi-Wear Leash",
        "desc": "Wear cross-body, around the waist, or hand-held with dual solid brass lock clasps."
      },
      {
        "num": "03",
        "title": "Zero-Rattle Hardware",
        "desc": "Matte anodized coating prevents metal clinking during vigorous park runs and trail hikes."
      },
      {
        "num": "04",
        "title": "Weatherproof Mountain Weave",
        "desc": "Engineered for humid Hong Kong summers, mountain trails, and coastal seaside promenades."
      }
    ],
    "materialsCare": {
      "materials": "Leash: 12mm kernmantle climbing rope with recycled braided sheath. Hardware: Solid brass & aluminum. Harness: Cushioned poly.",
      "care": "Rinse dirt with fresh water after beach or muddy walks. Wipe hardware with a dry microfiber cloth."
    },
    "reviews": [
      {
        "name": "Julian T.",
        "hasPhoto": true,
        "photoImg": "img/dog-2.jpg",
        "verified": true,
        "petMeta": "Border Collie · 18 kg · Size M",
        "stars": 5,
        "headline": "The hands-free cross-body is life changing",
        "text": "Holding my coffee while walking along Sai Kung waterfront has never been this relaxed. Outstanding build quality.",
        "helpful": 29,
        "date": "2 weeks ago"
      },
      {
        "name": "Chloe M.",
        "verified": true,
        "petMeta": "Corgi · 11 kg · Size S",
        "stars": 5,
        "headline": "Worth every dollar",
        "text": "Purchasing the kit saved significant money compared to individual pieces. The matching dispenser is sleek and never dangles.",
        "helpful": 19,
        "date": "1 month ago"
      },
      {
        "name": "David W.",
        "verified": true,
        "petMeta": "Labrador · 31 kg · Size L",
        "stars": 5,
        "headline": "Incredible strength",
        "text": "The climbing rope feel gives complete confidence without cutting into your palm or shoulders.",
        "helpful": 12,
        "date": "2 months ago"
      }
    ]
  },
  "dog_furniture": {
    "features": [
      {
        "num": "01",
        "title": "Orthopedic High-Density Core",
        "desc": "Conforms gently to skeletal pressure points, relieving hips and joints after long walks."
      },
      {
        "num": "02",
        "title": "Water-Repellent Protective Shell",
        "desc": "Concealed heavy-duty YKK zipper with liquid-resistant inner liner for effortless laundering."
      },
      {
        "num": "03",
        "title": "Architectural Aluminum & Ceramic",
        "desc": "Solid structural frames and weighted bases that stay grounded during energetic moments."
      },
      {
        "num": "04",
        "title": "Subdued Editorial Tones",
        "desc": "Tailored silhouettes in warm earth tones that complement modern apartment interiors."
      }
    ],
    "materialsCare": {
      "materials": "Core: CertiPUR-US certified memory foam. Cover: Breathable upholstery-grade linen-cotton blend with vegan leather piping.",
      "care": "Machine wash outer cover on cold gentle cycle. Air dry flat. Spot clean foam core with damp cloth if required."
    },
    "reviews": [
      {
        "name": "Priscilla N.",
        "hasPhoto": true,
        "photoImg": "img/dog-3.jpg",
        "verified": true,
        "petMeta": "Senior Beagle · 13 kg · Size Medium",
        "stars": 5,
        "headline": "My senior pup sleeps through the night",
        "text": "The memory foam doesn't bottom out at all. Fits right into our minimalist living room aesthetic.",
        "helpful": 31,
        "date": "3 weeks ago"
      },
      {
        "name": "Derek Y.",
        "verified": true,
        "petMeta": "French Bulldog · 12 kg · Standard Carrier",
        "stars": 5,
        "headline": "Best airline travel carrier ever",
        "text": "Fits seamlessly under the seat and unzips into a canopy bed at our hotel. Zero travel anxiety.",
        "helpful": 22,
        "date": "1 month ago"
      },
      {
        "name": "Alice T.",
        "verified": true,
        "petMeta": "Toy Poodle · 4 kg · Medium Bed",
        "stars": 5,
        "headline": "Gorgeous fabric quality",
        "text": "Doesn't trap dog hair like fleece beds do. Quick lint roll and it looks immaculate.",
        "helpful": 14,
        "date": "2 months ago"
      }
    ]
  },
  "dog_boop-bags": {
    "features": [
      {
        "num": "01",
        "title": "100% Plant-Based Biodegradable",
        "desc": "Zero plastic resin; breaks down naturally without leaving microplastic residue in soil."
      },
      {
        "num": "02",
        "title": "Extra-Thick Guaranteed Leak-Proof",
        "desc": "20-micron thickness with tear-resistant bottom gusset and smooth perforation lines."
      },
      {
        "num": "03",
        "title": "Precision Leash Attachment",
        "desc": "Elastic band lock anchors flush to any leash handle without bouncing against your hand."
      },
      {
        "num": "04",
        "title": "Sustainable Bamboo Craftsmanship",
        "desc": "Naturally antibacterial bamboo handle paired with smooth round-tip detangling bristles."
      }
    ],
    "materialsCare": {
      "materials": "Bags: Certified compostable cornstarch blend (PBAT + PLA). Dispenser: Food-grade matte silicone. Brushes: Moso bamboo & steel.",
      "care": "Store waste bags in a cool dry drawer. Wipe silicone dispenser clean with warm water."
    },
    "reviews": [
      {
        "name": "Raymond F.",
        "hasPhoto": true,
        "photoImg": "img/dog-4.jpg",
        "verified": true,
        "petMeta": "Samoyed · 22 kg",
        "stars": 5,
        "headline": "The grooming brush is remarkably gentle",
        "text": "Clears the thick undercoat with zero skin scratching. The bamboo finish feels substantial and premium.",
        "helpful": 16,
        "date": "1 week ago"
      },
      {
        "name": "Valerie S.",
        "verified": true,
        "petMeta": "Miniature Dachshund · 5 kg",
        "stars": 5,
        "headline": "Never tear or leak",
        "text": "Finally waste bags that tear cleanly along the dots without ripping through the bag itself.",
        "helpful": 13,
        "date": "3 weeks ago"
      },
      {
        "name": "Gordon K.",
        "verified": true,
        "petMeta": "Pug · 8 kg",
        "stars": 5,
        "headline": "Compact and silent",
        "text": "The silicone dispenser doesn't clatter against metal leash clips on night walks.",
        "helpful": 9,
        "date": "1 month ago"
      }
    ]
  },
  "cat_harnesses": {
    "features": [
      {
        "num": "01",
        "title": "Anatomical Escape-Proof Cut",
        "desc": "Contoured feline chest curvature prevents backing out while preserving shoulder mobility."
      },
      {
        "num": "02",
        "title": "Featherlight Breathable Air-Mesh",
        "desc": "Weighs under 65 grams to eliminate that frozen, low-crawling feeling for indoor cats."
      },
      {
        "num": "03",
        "title": "Whisper-Quiet Micro Fastener",
        "desc": "Minimizes sudden ripping noises that startle sound-sensitive feline ears during dressing."
      },
      {
        "num": "04",
        "title": "Balanced Dual Zinc-Alloy Rings",
        "desc": "Distributes leash tension evenly across back muscles during balcony and terrace walks."
      }
    ],
    "materialsCare": {
      "materials": "Body: Ultra-fine honeycomb poly air-mesh. Trim: Soft microfiber binding. Hardware: Zinc alloy.",
      "care": "Hand wash gently in lukewarm water with mild detergent. Lay flat to dry naturally in shade."
    },
    "reviews": [
      {
        "name": "Hannah P.",
        "hasPhoto": true,
        "photoImg": "img/cat-1.jpg",
        "verified": true,
        "petMeta": "British Shorthair · 4.8 kg · Size S",
        "stars": 5,
        "headline": "First harness my cat didn't flop over in",
        "text": "He usually goes limp the second a harness touches him. With this one he walked naturally around the terrace right away.",
        "helpful": 27,
        "date": "2 weeks ago"
      },
      {
        "name": "Clara T.",
        "verified": true,
        "petMeta": "Ragdoll · 5.5 kg · Size M",
        "stars": 5,
        "headline": "Truly gentle and quiet closure",
        "text": "The micro fastener is completely silent compared to harsh Velcro. Makes outdoor training effortless.",
        "helpful": 19,
        "date": "1 month ago"
      },
      {
        "name": "Keith L.",
        "verified": true,
        "petMeta": "Siamese · 3.8 kg · Size S",
        "stars": 5,
        "headline": "Escape-proof verified",
        "text": "Got spooked by a bird and backed up quickly; the harness stayed locked in place safely.",
        "helpful": 14,
        "date": "2 months ago"
      }
    ]
  },
  "cat_walk-kits": {
    "features": [
      {
        "num": "01",
        "title": "Shock-Absorbing Bungee Lead",
        "desc": "Gentle progressive spring absorbs unexpected darts without jerking delicate feline vertebrae."
      },
      {
        "num": "02",
        "title": "Featherlight 360 Swivel Clasp",
        "desc": "Miniature aircraft aluminum clasp eliminates heavy hanging weight against small feline necks."
      },
      {
        "num": "03",
        "title": "Compact Magnetic Treat Carrier",
        "desc": "One-handed magnetic snap allows instantaneous positive clicker reinforcement on outings."
      },
      {
        "num": "04",
        "title": "Subtle Dusk-Reflective Thread",
        "desc": "Woven reflective boundary stitching ensures high visibility during garden sunset strolls."
      }
    ],
    "materialsCare": {
      "materials": "Lead: Braided nylon bungee core with woven reflective threads. Hardware: Anodized aluminum.",
      "care": "Wipe down with a damp microfiber cloth. Do not soak metal carabiner."
    },
    "reviews": [
      {
        "name": "Jennifer K.",
        "hasPhoto": true,
        "photoImg": "img/cat-2.jpg",
        "verified": true,
        "petMeta": "Bengal Cat · 4.2 kg",
        "stars": 5,
        "headline": "Essential gear for adventure cats",
        "text": "The bungee leash makes outdoor exploration safe and low-stress. The featherlight clasp doesn't weigh him down.",
        "helpful": 21,
        "date": "3 weeks ago"
      },
      {
        "name": "Oscar H.",
        "verified": true,
        "petMeta": "Scottish Fold · 3.9 kg",
        "stars": 5,
        "headline": "Terrific ergonomics",
        "text": "The handle has a comfortable neoprene inner lining that feels wonderful during long backyard sessions.",
        "helpful": 15,
        "date": "1 month ago"
      },
      {
        "name": "Beatrice W.",
        "verified": true,
        "petMeta": "Domestic Longhair · 5.1 kg",
        "stars": 5,
        "headline": "Beautiful set",
        "text": "The color coordination with the harness looks so refined. Excellent craftsmanship.",
        "helpful": 11,
        "date": "2 months ago"
      }
    ]
  },
  "cat_furniture": {
    "features": [
      {
        "num": "01",
        "title": "Architectural Birch Plywood",
        "desc": "Solid sustainable multi-ply birch finished with pet-safe matte water-based sealant."
      },
      {
        "num": "02",
        "title": "Heavy-Base Anti-Tip Geometry",
        "desc": "Weighted bottom foundation prevents swaying even during high-velocity vertical launches."
      },
      {
        "num": "03",
        "title": "Tight Natural Sisal Fiber",
        "desc": "Machine-wound unbleached natural sisal provides years of instinctive scratching resistance."
      },
      {
        "num": "04",
        "title": "Washable Faux-Fur Inserts",
        "desc": "Cushions attach via concealed snap studs and detach in seconds for simple machine laundering."
      }
    ],
    "materialsCare": {
      "materials": "Frame: FSC-certified European birch plywood. Scratching: 100% natural unbleached sisal. Cushions: High-pile faux fur.",
      "care": "Wipe wood surfaces with dry or slightly damp cloth. Machine wash plush pads on gentle cycle."
    },
    "reviews": [
      {
        "name": "Simon C.",
        "hasPhoto": true,
        "photoImg": "img/cat-3.jpg",
        "verified": true,
        "petMeta": "2 Cats (Siberian & Mix) · Standard Tree",
        "stars": 5,
        "headline": "Actual fine furniture for cats",
        "text": "Doesn't look like an ugly carpet monstrosity. It looks like an architectural Scandinavian piece in our flat.",
        "helpful": 38,
        "date": "1 week ago"
      },
      {
        "name": "Grace N.",
        "verified": true,
        "petMeta": "Ragdoll · 6 kg · Donut Bed",
        "stars": 5,
        "headline": "Deep sleep confirmed",
        "text": "The memory foam base in the calming donut bed gives real joint support. She has not slept anywhere else.",
        "helpful": 26,
        "date": "3 weeks ago"
      },
      {
        "name": "Alan T.",
        "verified": true,
        "petMeta": "British Shorthair · 5 kg · Scratching Post",
        "stars": 5,
        "headline": "Zero wobble",
        "text": "Very heavy base. He stretches fully vertically without the pole lifting an inch off the floor.",
        "helpful": 17,
        "date": "1 month ago"
      }
    ]
  },
  "cat_boop-bags": {
    "features": [
      {
        "num": "01",
        "title": "Top-Entry Litter Containment",
        "desc": "Grated walk-off lid gently dislodges litter granules from paws right back into the tray."
      },
      {
        "num": "02",
        "title": "Stainless Steel Ergonomic Scoop",
        "desc": "Deep medical-grade steel blade sifts clumping litter cleanly without plastic flexing or snapping."
      },
      {
        "num": "03",
        "title": "Retractable Pin Grooming Tool",
        "desc": "Fine round-ended stainless steel bristles release trapped fur in a single push button click."
      },
      {
        "num": "04",
        "title": "Non-Stick Antibacterial Coating",
        "desc": "Smooth interior surfaces inhibit odor absorption and wipe spotless with minimal effort."
      }
    ],
    "materialsCare": {
      "materials": "Litter Box: BPA-free polypropylene. Scoop: 304 food-grade stainless steel with rubberized grip.",
      "care": "Wash litter pan monthly with warm water and pet-safe mild soap. Rinse scoop after each clean."
    },
    "reviews": [
      {
        "name": "Nicole V.",
        "hasPhoto": true,
        "photoImg": "img/cat-4.jpg",
        "verified": true,
        "petMeta": "Maine Coon · 7.5 kg · Litter Box",
        "stars": 5,
        "headline": "Finally zero litter tracking",
        "text": "The top-entry design stopped our energetic Maine Coon from kicking clay litter all over our hardwood floor.",
        "helpful": 29,
        "date": "2 weeks ago"
      },
      {
        "name": "Kelvin L.",
        "verified": true,
        "petMeta": "Exotic Shorthair · 4 kg · Slicker Brush",
        "stars": 5,
        "headline": "The push-button clean is so satisfying",
        "text": "One click and the entire fur mat slides into the bin. My cat purrs through every brushing session.",
        "helpful": 18,
        "date": "1 month ago"
      },
      {
        "name": "Iris C.",
        "verified": true,
        "petMeta": "Domestic Shorthair · 4.2 kg · Steel Scoop",
        "stars": 5,
        "headline": "Best scoop made",
        "text": "Heavy duty metal scoop that doesn't bend on cemented clumps at the bottom.",
        "helpful": 12,
        "date": "2 months ago"
      }
    ]
  },
  "exotic_harnesses": {
    "features": [
      {
        "num": "01",
        "title": "Feather-Touch Figure-8 Fit",
        "desc": "Ultra-soft micro cord gently contours ferrets, bearded dragons, and gliders without chest compression."
      },
      {
        "num": "02",
        "title": "Friction-Free Micro-Fleece",
        "desc": "Velvet-soft underlayer protects sensitive scales, soft glider gliding membranes, and rodent fur."
      },
      {
        "num": "03",
        "title": "Infinite Micro-Adjustment",
        "desc": "Smooth friction barrel lock allows precise millimeter adjustment without painful snap pinching."
      },
      {
        "num": "04",
        "title": "Flexible 1.5m Tangle-Free Tether",
        "desc": "Allows safe foraging exploration during supervised outdoor lawn picnics and garden outings."
      }
    ],
    "materialsCare": {
      "materials": "Cord: Soft-braided polypropylene. Lining: Friction-free microfiber fleece. Fastener: Spring-free polymer barrel.",
      "care": "Hand wash in cool water with gentle detergent. Air dry thoroughly before next use."
    },
    "reviews": [
      {
        "name": "Dr. Bryan H.",
        "hasPhoto": true,
        "photoImg": "img/exo-1.jpg",
        "verified": true,
        "petMeta": "Ferret · 1.1 kg",
        "stars": 5,
        "headline": "Does not slip off slender shoulders",
        "text": "Ferrets are notoriously liquid. This figure-8 design holds securely without any tight constriction.",
        "helpful": 20,
        "date": "2 weeks ago"
      },
      {
        "name": "Cynthia W.",
        "verified": true,
        "petMeta": "Bearded Dragon · 450 g",
        "stars": 5,
        "headline": "Scale-safe and comfortable",
        "text": "The fleece underlayer doesn't snag on dorsal spines. He loves his sunny terrace basking walks.",
        "helpful": 15,
        "date": "1 month ago"
      },
      {
        "name": "Felix M.",
        "verified": true,
        "petMeta": "Sugar Glider Pair · 120 g",
        "stars": 5,
        "headline": "Very gentle engineering",
        "text": "Extremely lightweight. Does not impede natural gliding or climbing movements.",
        "helpful": 9,
        "date": "2 months ago"
      }
    ]
  },
  "exotic_walk-kits": {
    "features": [
      {
        "num": "01",
        "title": "Subterranean Fleece Burrow",
        "desc": "Double-layered cozy fleece mimicry creates a dark, reassuring haven for small prey animals."
      },
      {
        "num": "02",
        "title": "Concealed Mesh Air-Channels",
        "desc": "Maintains continuous fresh oxygen flow while keeping internal visibility calm, private, and dim."
      },
      {
        "num": "03",
        "title": "Broad Cross-Body Travel Strap",
        "desc": "Evenly balances carrying weight during transit to veterinary clinics and outdoor events."
      },
      {
        "num": "04",
        "title": "Reversible Washable Inner Liner",
        "desc": "Quick-detach interior sleeve allows effortless spot cleaning and rapid hygienic turnaround."
      }
    ],
    "materialsCare": {
      "materials": "Outer: Water-resistant ripstop canvas. Inner: Thermal anti-pill fleece. Strap: Cotton webbing.",
      "care": "Machine wash inner pouch on gentle cycle. Wipe canvas shell with a sanitizing wipe."
    },
    "reviews": [
      {
        "name": "Anson K.",
        "hasPhoto": true,
        "photoImg": "img/exo-2.jpg",
        "verified": true,
        "petMeta": "African Pygmy Hedgehog · 380 g",
        "stars": 5,
        "headline": "Essential for vet visits",
        "text": "Keeps my hedgehog quiet and warm in air-conditioned taxis. The hidden ventilation mesh is very clever.",
        "helpful": 17,
        "date": "3 weeks ago"
      },
      {
        "name": "Elaine P.",
        "verified": true,
        "petMeta": "Sugar Glider · 130 g",
        "stars": 5,
        "headline": "Bonding pouch perfection",
        "text": "The fleece is completely lint-free so delicate toenails never get caught in thread loops.",
        "helpful": 12,
        "date": "1 month ago"
      },
      {
        "name": "Terrence B.",
        "verified": true,
        "petMeta": "Fancy Rats (Duo) · 600 g",
        "stars": 5,
        "headline": "Durable and well made",
        "text": "My boys feel secure inside and the cross-body strap keeps both my hands totally free.",
        "helpful": 8,
        "date": "2 months ago"
      }
    ]
  },
  "exotic_furniture": {
    "features": [
      {
        "num": "01",
        "title": "Calibrated Thermal Ventilation",
        "desc": "Precision top mesh allows 100% UVB penetration while maintaining stable thermal gradients."
      },
      {
        "num": "02",
        "title": "Natural Slate & Untreated Timber",
        "desc": "Durable heat-retaining shale and kiln-dried hardwoods free from toxic glues or chemical resins."
      },
      {
        "num": "03",
        "title": "Escape-Proof Track Architecture",
        "desc": "Precision glass sliding channels and key-lock integration safeguard agile reptiles and climbers."
      },
      {
        "num": "04",
        "title": "Watertight Deep Bioactive Basin",
        "desc": "Accommodates rich drainage layers, live bioactive substrate, and natural moss colonies."
      }
    ],
    "materialsCare": {
      "materials": "Enclosures: Ultra-clear float glass, stainless steel mesh, aluminum framing. Hardscape: Natural slate & Malaysian driftwood.",
      "care": "Clean glass with distilled water and microfiber cloth. Sterilize slate and wood with veterinary F10 disinfectant."
    },
    "reviews": [
      {
        "name": "Arthur N.",
        "hasPhoto": true,
        "photoImg": "img/exo-3.jpg",
        "verified": true,
        "petMeta": "Crested Gecko · Bioactive Terrarium Tank",
        "stars": 5,
        "headline": "Flawless bioactive glass enclosure",
        "text": "Deep bottom basin holds 10 cm of drainage and live substrate without any leaking. Mesh top handles UVB perfectly.",
        "helpful": 34,
        "date": "2 weeks ago"
      },
      {
        "name": "Janice L.",
        "verified": true,
        "petMeta": "Syrian Hamster · Birch Wheel",
        "stars": 5,
        "headline": "Completely silent running",
        "text": "Dual ball-bearing mechanism means zero squeaks at 3 AM. The solid wood surface is gentle on paws.",
        "helpful": 23,
        "date": "3 weeks ago"
      },
      {
        "name": "Dr. Stephen F.",
        "verified": true,
        "petMeta": "Green Cheek Conure · Flight Cage",
        "stars": 5,
        "headline": "Wrought iron craftsmanship is top tier",
        "text": "Non-toxic powder coating and tight bar spacing. Plenty of room for horizontal flight and foraging branches.",
        "helpful": 16,
        "date": "1 month ago"
      }
    ]
  },
  "exotic_boop-bags": {
    "features": [
      {
        "num": "01",
        "title": "Heavy Non-Tip Ceramic Base",
        "desc": "Substantial tare weight stops energetic tortoises and rabbits from tipping bowls or baths."
      },
      {
        "num": "02",
        "title": "Natural Volcanic Dust Containment",
        "desc": "Enclosed spherical architecture keeps fine pumice dust inside the chamber during high-speed rolling."
      },
      {
        "num": "03",
        "title": "Anti-Scatter Wooden Hay Station",
        "desc": "Smooth rounded cedar slats protect delicate noses while cutting timothy hay floor scatter by 85%."
      },
      {
        "num": "04",
        "title": "Non-Porous Easy-Sanitize Glaze",
        "desc": "Food-grade mineral glaze resists bacterial buildup and wipes immaculate with warm water."
      }
    ],
    "materialsCare": {
      "materials": "Ceramics: High-fire non-porous stoneware. Hay feeder: FSC kiln-dried fir wood. Dust bath: Ceramic & acrylic dome.",
      "care": "Rinse ceramic bowls daily with warm water. Wipe wooden hay racks with a dry cloth."
    },
    "reviews": [
      {
        "name": "Fiona M.",
        "hasPhoto": true,
        "photoImg": "img/exo-4.jpg",
        "verified": true,
        "petMeta": "Chinchilla · Dust Bath House",
        "stars": 5,
        "headline": "Dust cloud in the room is gone",
        "text": "The dome shape lets him roll enthusiastically without coating the entire living room in volcanic dust.",
        "helpful": 21,
        "date": "1 week ago"
      },
      {
        "name": "Herman Y.",
        "verified": true,
        "petMeta": "Holland Lop Rabbit · Hay Station",
        "stars": 5,
        "headline": "Cuts down on hay waste drastically",
        "text": "The wooden slats keep the hay clean and off the hutch floor. Sturdy and chew-safe.",
        "helpful": 15,
        "date": "3 weeks ago"
      },
      {
        "name": "Samson C.",
        "verified": true,
        "petMeta": "Hermann Tortoise · Soaking Dish",
        "stars": 5,
        "headline": "Ideal low ramp entry",
        "text": "The textured slope gives my tortoise great traction while walking in for daily hydration and shell soaking.",
        "helpful": 11,
        "date": "1 month ago"
      }
    ]
  }
};

    // =========================================================================
    // 2B. Species-Specific Product Overrides (Avian & Small Mammal Habitats)
    // =========================================================================
    window.PAWONE_DATA.productSpecs = {
      "avian_habitat": {
        "features": [
          {
            "num": "01",
            "title": "Non-Toxic Powder-Coated Wrought Iron",
            "desc": "Lead-free and zinc-free hammered finish built to withstand inquisitive parrot beaks safely."
          },
          {
            "num": "02",
            "title": "Precision Tight Bar Spacing",
            "desc": "Calibrated bar intervals safeguard small-to-medium birds while supporting confident vertical climbing."
          },
          {
            "num": "03",
            "title": "Horizontal Flight & Perch Architecture",
            "desc": "Generous lateral span encourages natural wing-stretching, foraging setups, and multi-perch zoning."
          },
          {
            "num": "04",
            "title": "Slide-Out Stainless Sanitization Tray",
            "desc": "Deep removable bottom tray and seed guard simplify daily spot cleaning without disturbing perches."
          }
        ],
        "materialsCare": {
          "materials": "Frame: Heavy-gauge wrought iron with bird-safe baked powder coat. Perches: Untreated kiln-dried Java hardwood. Bowls: 304 stainless steel.",
          "care": "Wipe bars and slide-out tray weekly with warm water and avian-safe F10 veterinary disinfectant. Air dry natural wood perches completely."
        },
        "reviews": [
          {
            "name": "Dr. Stephen F.",
            "hasPhoto": true,
            "photoImg": "img/exo-3.jpg",
            "verified": true,
            "petMeta": "Green Cheek Conure · Flight Cage",
            "stars": 5,
            "headline": "Wrought iron craftsmanship is top tier",
            "text": "Non-toxic powder coating and tight bar spacing. Plenty of room for horizontal flight and foraging branches.",
            "helpful": 24,
            "date": "2 weeks ago"
          },
          {
            "name": "Clara W.",
            "verified": true,
            "petMeta": "Cockatiel Pair · 2 Years",
            "stars": 5,
            "headline": "Easy-clean slide tray saves so much time",
            "text": "The locking feeder doors and deep bottom tray keep seed hulls off our living room floor.",
            "helpful": 14,
            "date": "1 month ago"
          },
          {
            "name": "Raymond H.",
            "verified": true,
            "petMeta": "Caique · Java Wood Perch",
            "stars": 5,
            "headline": "Varied diameters keep feet healthy",
            "text": "Natural Java wood textures give great grip and prevent pressure sores.",
            "helpful": 11,
            "date": "2 months ago"
          }
        ]
      },
      "small_mammal_habitat": {
        "features": [
          {
            "num": "01",
            "title": "Kiln-Dried Untreated Natural Timber",
            "desc": "Crafted from pet-safe birch and FSC fir wood free from chemical glues, varnishes, or sharp splinters."
          },
          {
            "num": "02",
            "title": "Whisper-Quiet & Ergonomic Engineering",
            "desc": "Solid running tracks and gentle-grade ramps protect delicate small-mammal spines, hocks, and tiny toes."
          },
          {
            "num": "03",
            "title": "Ventilated Multi-Zone Comfort",
            "desc": "Balances breezy daytime visibility with sheltered retreat zones for restful burrowing and naps."
          },
          {
            "num": "04",
            "title": "Removable Easy-Sanitize Tray",
            "desc": "Slide-out floor liner allows rapid bedding swaps and spotless hygiene in under two minutes."
          }
        ],
        "materialsCare": {
          "materials": "Frame: Kiln-dried untreated birch & FSC cedar timber. Hardware: Stainless steel bearings and rust-resistant latches.",
          "care": "Spot-clean wooden surfaces with a damp cloth and pet-safe enzymatic mist. Wipe down removable trays weekly."
        },
        "reviews": [
          {
            "name": "Janice L.",
            "hasPhoto": true,
            "photoImg": "img/exo-2.jpg",
            "verified": true,
            "petMeta": "Syrian Hamster · Birch Wheel",
            "stars": 5,
            "headline": "Completely silent running",
            "text": "Dual ball-bearing mechanism means zero squeaks at 3 AM. The solid wood surface is gentle on paws.",
            "helpful": 23,
            "date": "2 weeks ago"
          },
          {
            "name": "Herman Y.",
            "verified": true,
            "petMeta": "Holland Lop Rabbit · Two-Story Hutch",
            "stars": 5,
            "headline": "Sturdy, chew-safe, and effortless to clean",
            "text": "The gentle ramp angle and slide-out tray make daily maintenance simple and keep our bunny happy indoors.",
            "helpful": 18,
            "date": "1 month ago"
          },
          {
            "name": "Beatrice C.",
            "verified": true,
            "petMeta": "Guinea Pig Duo · 2.1 kg",
            "stars": 5,
            "headline": "Zero splintering and great airflow",
            "text": "Solid craftsmanship with smooth rounded edges everywhere our piggies explore.",
            "helpful": 12,
            "date": "2 months ago"
          }
        ]
      }
    };

    // =========================================================================
    // 3. Studio Activities & Workshops (4 HK Studios)
    // =========================================================================
    window.PAWONE_DATA.activities = {
  "puppy-socialization": {
    "id": "puppy-socialization",
    "title": "Puppy Socialization",
    "eyebrow": "Sat, Dec 12 · Tsim Sha Tsui",
    "eventDate": "Sat, Dec 12, 2026",
    "time": "Sat, Dec 12, 2026 · 2:00 PM – 4:00 PM",
    "venueName": "PawOne Flagship Studio · Tsim Sha Tsui",
    "address": "100 Canton Road, Tsim Sha Tsui, Kowloon",
    "location": "PawOne Flagship Studio, 100 Canton Road, Tsim Sha Tsui",
    "transitNote": "3-minute walk from Tsim Sha Tsui MTR Exit A1. Pet-friendly elevator and stroller parking at Ground Entrance.",
    "petType": "Puppies (10–24 Weeks) & Pet Parents",
    "price": 180,
    "feeText": "HK$180 / Puppy (Includes HK$100 Store Voucher)",
    "availableSlots": 8,
    "spotsLabel": "8 SPOTS LEFT",
    "badge": "8 SPOTS LEFT",
    "img": "img/activity-puppy.jpg",
    "slogan": "Step into perfect fit.",
    "summary": "A guided, positive-reinforcement play and harness-fitting session designed for puppies aged 10–24 weeks to build confidence around new textures, sounds, and friendly canine companions.",
    "instructor": "Dr. Chloe Lam",
    "instructorTitle": "Certified Canine Behaviorist, CPDT-KA",
    "instructorBio": "Over 10 years leading fear-free puppy socialization and ergonomic harness-fitting clinics across Hong Kong veterinary studios.",
    "prepNote": "Please bring your puppy vaccination record card (at least first DHPPi shot completed), soft training treats, and arrive 10 minutes early.",
    "prepItems": [
      "Vaccination record card (at least first DHPPi dose completed)",
      "High-value bite-sized training treats for immediate positive reinforcement",
      "Current everyday collar or harness and standard walking leash",
      "Portable travel water bowl or small blanket with familiar home scent",
      "Two absorbent pee pads (biodegradable waste bags provided on site)"
    ],
    "goodToKnow": [
      "Please arrive 10 minutes prior to session for temperature check and scent acclimation",
      "Medical-grade veterinary enzyme sanitization conducted before and after every session",
      "Up to 2 adults per puppy permitted to preserve a calm, comfortable environment",
      "Complimentary rescheduling or cancellation up to 24 hours prior to event"
    ],
    "highlights": [
      "1-on-1 custom ergonomic harness & collar fitting by PawOne gear specialists",
      "Supervised puppy playgroups matched by size and play style",
      "Urban desensitization toolkit for Hong Kong MTR and promenade walks",
      "Complimentary Puppy Starter Pack + HK$100 PawOne retail voucher"
    ],
    "agenda": [
      {
        "time": "14:00 – 14:20",
        "title": "Welcome Check-In & Calm Decompression",
        "desc": "Nurse health check, scent acclimation mat play, and custom harness sizing."
      },
      {
        "time": "14:20 – 14:55",
        "title": "Off-Leash Confidence & Body Language Play",
        "desc": "Small-group matched play sessions supervised by certified trainers."
      },
      {
        "time": "14:55 – 15:30",
        "title": "Urban Sound & Texture Obstacle Course",
        "desc": "Gentle exposure to grates, umbrellas, stroller wheels, and ambient traffic audio."
      },
      {
        "time": "15:30 – 16:00",
        "title": "1-on-1 Harness Fit & Q&A Graduation",
        "desc": "Ergonomic 3-point harness adjustment and puppy starter kit handover."
      }
    ]
  },
  "feline-enrichment": {
    "id": "feline-enrichment",
    "title": "Feline Enrichment",
    "eyebrow": "Sun, Dec 13 · Causeway Bay",
    "eventDate": "Sun, Dec 13, 2026",
    "time": "Sun, Dec 13, 2026 · 2:00 PM – 4:00 PM",
    "venueName": "PawOne Feline Lounge · Causeway Bay",
    "address": "18 Paterson Street, Fashion Walk, Causeway Bay",
    "location": "PawOne Feline Lounge, 18 Paterson Street, Causeway Bay",
    "transitNote": "2-minute walk from Causeway Bay MTR Exit E. Dedicated quiet feline studio on 2/F.",
    "petType": "Indoor Cats & Kittens (All Ages) + Pet Parents",
    "price": 220,
    "feeText": "HK$220 / Cat (Includes Organic Catnip Toy Set)",
    "availableSlots": 5,
    "spotsLabel": "5 SPOTS LEFT",
    "badge": "5 SPOTS LEFT",
    "img": "img/activity-cat.jpg",
    "slogan": "Thriving in every leap.",
    "summary": "Discover how vertical territory, scent puzzles, and adventure-harness training transform apartment living into an instinctive paradise for curious indoor cats.",
    "instructor": "Marcus Yuen",
    "instructorTitle": "Feline Behavior & Habitat Designer, IAABC",
    "instructorBio": "Architectural pet furniture designer and certified feline enrichment consultant specializing in Hong Kong apartment layouts.",
    "prepNote": "Cats must arrive in a secure, covered hard or soft-sided carrier. Pheromone-sprayed quiet zones are prepared at every table.",
    "prepItems": [
      "Enclosed, well-ventilated cat travel carrier or hard-shell crate (mandatory)",
      "Familiar scent towel to drape over carrier during transit",
      "High-reward lickable cat treats (Churu) or freeze-dried meat bits",
      "Smartphone photo of your living room or window setup for architectural space planning",
      "FVRCP vaccination record card if attending with your cat"
    ],
    "goodToKnow": [
      "100% canine-free quiet zone: no dogs allowed and strictly zero flash photography",
      "Continuous Feliway calming pheromone diffusion with individual sanctuary pods",
      "Double-door safety airlock system: outer door remains bolted before opening carriers",
      "Solo guardians welcome: owners may attend without cats and take home custom fitting kits"
    ],
    "highlights": [
      "Custom apartment vertical-space blueprint tailored to your home layout",
      "Hands-on escape-proof cat harness fitting and indoor clicker training",
      "Interactive prey-sequence play techniques to prevent night zoomies",
      "Take-home Organic Catnip Mouse Trio + HK$100 PawOne voucher"
    ],
    "agenda": [
      {
        "time": "14:00 – 14:20",
        "title": "Pheromone Acclimation & Carrier Comfort",
        "desc": "Feliway-diffused private pods and stress-free carrier exit techniques."
      },
      {
        "time": "14:20 – 15:00",
        "title": "Vertical Territory & Climbing Wall Design",
        "desc": "Hands-on testing of birch cat trees, window hammocks, and sisal angles."
      },
      {
        "time": "15:00 – 15:35",
        "title": "Escape-Proof Harness & Clicker Workshop",
        "desc": "Step-by-step desensitization to figure-hug mesh harnesses and bungee leads."
      },
      {
        "time": "15:35 – 16:00",
        "title": "Foraging Puzzle Bar & Hydration Tasting",
        "desc": "Ceramic fountain trials and custom organic catnip blending."
      }
    ]
  },
  "exotic-terrarium": {
    "id": "exotic-terrarium",
    "title": "Exotic Terrarium",
    "eyebrow": "Sat, Dec 19 · Mong Kok",
    "eventDate": "Sat, Dec 19, 2026",
    "time": "Sat, Dec 19, 2026 · 2:00 PM – 4:30 PM",
    "venueName": "PawOne Exotic Studio · Mong Kok",
    "address": "8 Argyle Street, Langham Place Studio, Mong Kok",
    "location": "PawOne Exotic Studio, 8 Argyle Street, Mong Kok",
    "transitNote": "Direct access via Mong Kok MTR Exit C3. Climate-controlled 26°C reptile & small-pet studio.",
    "petType": "Reptiles, Amphibians, Hamsters & Small Exotic Companions",
    "price": 280,
    "feeText": "HK$280 / Participant (Includes Bioactive Starter Kit)",
    "availableSlots": 10,
    "spotsLabel": "10 SPOTS LEFT",
    "badge": "10 SPOTS LEFT",
    "img": "img/activity-terrarium.jpg",
    "slogan": "A wild world, in balance.",
    "summary": "A hands-on masterclass in building self-sustaining bioactive glass terrariums and natural wooden habitats with accurate UVB, thermal gradients, and microclimates.",
    "instructor": "Dr. Kelvin Tse",
    "instructorTitle": "Exotic Companion Vet & Bioactive Specialist",
    "instructorBio": "Exotic animal clinician and herpetology habitat curator with 12 years of experience in reptile, amphibian, and small mammal husbandry.",
    "prepNote": "All botanical substrates, slate caves, cork bark, and drainage layers are provided on-site. You may bring enclosure photos for diagnostics.",
    "prepItems": [
      "Current tank or cage dimensions (length, width, height) and lamp wattage records",
      "Photographs of current enclosure setup and hygrometer/thermometer readings",
      "Questions regarding heating cycles, seasonal shedding, or humidity retention",
      "Comfortable workshop attire suitable for handling natural moss, slate, and substrate"
    ],
    "goodToKnow": [
      "All botanical substrates, drainage layers, slate caves, and cork bark provided on site",
      "Live companion animals optional: workshop focuses on terrarium construction and diagnostics",
      "Class size capped at 10 participants for personalized veterinary guidance",
      "Includes HK$120 studio voucher redeemable toward any PawOne Terrarium or Hutch"
    ],
    "highlights": [
      "Build and take home your own mini bioactive moss & slate habitat kit",
      "Scientific UVB & ceramic heating calibration guide for Hong Kong seasons",
      "Safe wood, substrate, and enrichment selection for hamsters, rabbits & reptiles",
      "Includes HK$120 credit toward any PawOne Terrarium or Hutch"
    ],
    "agenda": [
      {
        "time": "14:00 – 14:30",
        "title": "Microclimate & Thermal Gradient Fundamentals",
        "desc": "Mastering UVB spectrums, basking slate temperatures, and humidity zones."
      },
      {
        "time": "14:30 – 15:15",
        "title": "Bioactive Substrate & Drainage Layering",
        "desc": "Building LECA drainage, charcoal filtration, moss, and springtail ecosystems."
      },
      {
        "time": "15:15 – 16:00",
        "title": "Hardscape Sculpting: Driftwood & Slate Caves",
        "desc": "Designing secure shedding hides for geckos, beardies, tortoises, and small mammals."
      },
      {
        "time": "16:00 – 16:30",
        "title": "Enclosure Audit & Husbandry Q&A",
        "desc": "1-on-1 review of your home setup with Dr. Kelvin Tse."
      }
    ]
  },
  "autumn-portrait": {
    "id": "autumn-portrait",
    "title": "Autumn Portrait",
    "eyebrow": "Sun, Dec 20 · Sai Kung",
    "eventDate": "Sun, Dec 20, 2026",
    "time": "Sun, Dec 20, 2026 · 11:00 AM – 5:30 PM",
    "venueName": "PawOne Waterfront Lawn · Sai Kung",
    "address": "Sai Kung Waterfront Park Lawn, Wai Man Road, Sai Kung",
    "location": "PawOne Waterfront Lawn Pop-Up, Wai Man Road, Sai Kung",
    "transitNote": "5-minute walk from Sai Kung Pier Public Minibus Terminus. Shaded pet rest tents and water station on site.",
    "petType": "All Dogs, Cats & Exotic Pets Welcome",
    "price": 150,
    "feeText": "HK$150 / Family (100% Donated to HK Local Shelters)",
    "availableSlots": 24,
    "spotsLabel": "24 SLOTS AVAILABLE",
    "badge": "CHARITY EVENT",
    "img": "img/activity-autumn.jpg",
    "slogan": "Memories to take home.",
    "summary": "Celebrate the golden autumn breeze in Sai Kung with professional pet portrait photography, seasonal knitwear styling, and our annual Give Back shelter adoption drive.",
    "instructor": "Sonia Kwok",
    "instructorTitle": "Editorial Pet Photographer",
    "instructorBio": "Award-winning pet portrait artist capturing candid outdoor moments for dogs, cats, and small companions across Hong Kong.",
    "prepNote": "Reservation includes a 20-minute dedicated golden-hour mini shoot, 3 retouched high-res digital portraits, and 1 framed fine-art print.",
    "prepItems": [
      "Favorite pet squeaker or high-value treat to engage eye contact during shooting",
      "Grooming brush or wet wipes for quick touch-ups prior to your photo slot",
      "Secure leash or harness (retractable leashes discouraged on open lawns)",
      "Seasonal accessories if desired (complimentary PawOne knit styling provided)"
    ],
    "goodToKnow": [
      "Reservation includes a 20-minute golden-hour mini shoot and 3 retouched digital files",
      "100% of registration fees donated directly to registered Hong Kong animal rescue shelters",
      "Multi-pet families welcome: up to 3 pets per family slot at no additional charge",
      "In the event of inclement weather, shoot shifts to PawOne Flagship indoor studio"
    ],
    "highlights": [
      "20-minute outdoor portrait session by award-winning editorial pet photographer Sonia Kwok",
      "Includes 3 high-resolution retouched digital portraits and 1 framed fine-art print",
      "Complimentary autumn styling with PawOne cashmere knitwear and brass hardware",
      "100% of entry fees donated to Hong Kong local rescue shelters"
    ],
    "agenda": [
      {
        "time": "11:00 – 13:00",
        "title": "Morning Golden Lawn Portraits & Styling",
        "desc": "Complimentary styling with PawOne autumn knit sweaters and vegan leather collars."
      },
      {
        "time": "13:00 – 15:00",
        "title": "Shelter Give Back Meet & Greet",
        "desc": "Meet local Hong Kong rescue volunteers and learn about foster-to-adopt programs."
      },
      {
        "time": "15:00 – 17:30",
        "title": "Sunset Promenade Portrait Sessions",
        "desc": "Warm natural-light coastal portraits with fine-art print ordering."
      }
    ]
  }
};

    // =========================================================================
    // 4. Data Access & Path Resolution Helpers
    // =========================================================================
    window.PAWONE_DATA.getProduct = function (id) {
        return window.PAWONE_DATA.products[id] || null;
    };

    window.PAWONE_DATA.getCategorySpec = function (pet, cat, productId) {
        if (productId === 'exo-3' || productId === 'exo-8') {
            return window.PAWONE_DATA.productSpecs['avian_habitat'];
        }
        if (productId === 'exo-2' || productId === 'exo-4') {
            return window.PAWONE_DATA.productSpecs['small_mammal_habitat'];
        }
        const key = `${pet}_${cat}`;
        return window.PAWONE_DATA.categorySpecs[key] || window.PAWONE_DATA.categorySpecs['dog_harnesses'];
    };

    window.PAWONE_DATA.getActivity = function (id) {
        return window.PAWONE_DATA.activities[id] || null;
    };

    window.PAWONE_DATA.formatPrice = function (amount) {
        const val = Math.round(Number(amount) || 0);
        return `HK$${val.toLocaleString('en-US')}`;
    };

    window.PAWONE_DATA.resolveAssetPath = function (path) {
        if (!path) return '';
        if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
            return path;
        }
        const cleanPath = path.replace(/^(\.\.\/|\.\/)+/, '');
        const isSubdir = (
            window.location.pathname.includes('/product/') ||
            window.location.pathname.includes('/retail/') ||
            window.location.pathname.includes('/event/') ||
            window.location.pathname.includes('/reservation/') ||
            document.querySelector('link[href*="../universalStyle.css"]') !== null
        );
        return isSubdir ? '../' + cleanPath : './' + cleanPath;
    };

    // =========================================================================
    // 5. Realistic Differentiated Ratings & Review Counts (P1-1 Spec)
    // =========================================================================
    (function initDifferentiatedProductRatings() {
        const ratingTable = [4.7, 4.8, 4.9, 4.6, 5.0, 4.8, 4.9, 4.7, 4.8, 4.9, 4.6, 4.8];
        const countBases = [248, 184, 312, 96, 68, 142, 218, 79, 134, 280, 52, 165];
        const pctTable = [97, 96, 99, 94, 98, 95, 98, 93, 96, 97, 95, 96];

        Object.keys(window.PAWONE_DATA.products).forEach((id, idx) => {
            const p = window.PAWONE_DATA.products[id];
            if (!p) return;
            let hash = 0;
            for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash) + id.charCodeAt(i);
            const absHash = Math.abs(hash);

            p.rating = ratingTable[(idx + absHash) % ratingTable.length];
            p.reviewCount = (countBases[(idx + absHash) % countBases.length] + (absHash % 27)) % 323 + 18;
            p.recommendPct = pctTable[(idx + absHash) % pctTable.length];
        });
    })();

})();
