/**
 * Demo data for the client review build.
 * Everything the site shows comes from this file: no database is needed.
 * Edit names, prices or text here and redeploy to change what the client sees.
 */
import type { Category, Enquiry, Product, Settings } from "./types";

const HOUR = 3600 * 1000;
/** Times are relative to when the server starts, so the demo always looks recent. */
const ago = (hours: number) => new Date(Date.now() - hours * HOUR).toISOString();
const inDays = (days: number) => new Date(Date.now() + days * 24 * HOUR + 5.5 * HOUR).toISOString().slice(0, 10);

export { DEMO_LOGIN } from "./demo";

export const settings: Settings = {
  "storeName": "Varahi Flowers",
  "tagline": "Divine flowers for every special moment",
  "whatsapp": "919473025736",
  "phone": "+91 94730 25736",
  "email": "hello@varahiflowers.com",
  "address": "",
  "city": "",
  "hours": "Every day, 5:30 am – 9:30 pm",
  "deliveryNote": "Flowers are picked up from the market at dawn and strung fresh the same day. For weddings, events and bulk orders, please book at least 2 days ahead.",
  "announcement": "Fresh pooja flowers delivered every morning · Wedding & event bookings open on WhatsApp"
};

export const categories: Category[] = [
  {
    "id": "pooja-flowers",
    "name": "Pooja Flowers",
    "slug": "pooja-flowers",
    "description": "Daily pooja kits, lotus, tulsi and archanai flowers, picked from the market at dawn for your home altar or temple visit.",
    "image": "",
    "order": 1,
    "active": true
  },
  {
    "id": "garlands",
    "name": "Garlands",
    "slug": "garlands",
    "description": "Hand-strung malai for deities, photo frames, guests and every occasion, from simple marigold to rich rose and jasmine.",
    "image": "",
    "order": 2,
    "active": true
  },
  {
    "id": "wedding-flowers",
    "name": "Wedding Flowers",
    "slug": "wedding-flowers",
    "description": "Kalyana malai pairs, bridal jadai and muhurtham flowers, strung on the morning of your wedding.",
    "image": "",
    "order": 3,
    "active": true
  },
  {
    "id": "bouquets",
    "name": "Bouquets",
    "slug": "bouquets",
    "description": "Fresh hand-tied bouquets and flower boxes for birthdays, anniversaries, congratulations and get-well wishes.",
    "image": "",
    "order": 4,
    "active": true
  },
  {
    "id": "event-decoration",
    "name": "Event Decoration",
    "slug": "event-decoration",
    "description": "Mandap, stage, entrance and car decoration for weddings, housewarmings, naming ceremonies and functions.",
    "image": "",
    "order": 5,
    "active": true
  },
  {
    "id": "jasmine-hair-flowers",
    "name": "Jasmine & Hair Flowers",
    "slug": "jasmine-hair-flowers",
    "description": "Madurai malli, mullai and kanakambaram strung tight and sold by the mozham, plus ready veni and gajra.",
    "image": "",
    "order": 6,
    "active": true
  },
  {
    "id": "loose-flowers",
    "name": "Loose Flowers",
    "slug": "loose-flowers",
    "description": "Fresh petals and loose blooms by weight for pooja, rangoli, archanai and decoration.",
    "image": "",
    "order": 7,
    "active": true
  },
  {
    "id": "festival-specials",
    "name": "Festival Specials",
    "slug": "festival-specials",
    "description": "Seasonal flower packs for Varalakshmi Vratham, Navaratri, Diwali, Karthigai Deepam and Pongal.",
    "image": "",
    "order": 8,
    "active": true
  }
];

const productRows: Omit<Product, "updatedAt">[] = [
  {
    "id": "daily-pooja-flower-kit",
    "name": "Daily pooja flower kit",
    "slug": "daily-pooja-flower-kit",
    "categoryId": "pooja-flowers",
    "description": "A ready plate for the home altar: marigold, rose, jasmine string, tulsi sprigs and a few lotus buds. Packed fresh every morning so you can start your pooja without a market run.",
    "images": [],
    "price": 149,
    "compareAtPrice": 179,
    "unit": "per kit",
    "options": [
      {
        "label": "Small",
        "price": 149
      },
      {
        "label": "Family",
        "price": 249
      }
    ],
    "stock": 40,
    "featured": true,
    "active": true,
    "tags": [
      "pooja",
      "daily",
      "kit",
      "marigold",
      "rose"
    ]
  },
  {
    "id": "fresh-lotus-thamarai",
    "name": "Fresh lotus (thamarai)",
    "slug": "fresh-lotus-thamarai",
    "categoryId": "pooja-flowers",
    "description": "Pink lotus buds and blooms, loved by Lakshmi and Varahi Amman. Ideal for Friday pooja and temple offering.",
    "images": [],
    "price": 30,
    "compareAtPrice": null,
    "unit": "per flower",
    "options": [
      {
        "label": "Single",
        "price": 30
      },
      {
        "label": "Bunch of 5",
        "price": 130
      },
      {
        "label": "Bunch of 11",
        "price": 270
      }
    ],
    "stock": 60,
    "featured": true,
    "active": true,
    "tags": [
      "lotus",
      "thamarai",
      "pooja",
      "friday"
    ]
  },
  {
    "id": "tulsi-mala-loose-tulsi",
    "name": "Tulsi mala & loose tulsi",
    "slug": "tulsi-mala-loose-tulsi",
    "categoryId": "pooja-flowers",
    "description": "Holy basil strung as a mala for Perumal and Krishna, or loose sprigs for archanai.",
    "images": [],
    "price": 80,
    "compareAtPrice": null,
    "unit": "per piece",
    "options": [
      {
        "label": "Loose tulsi bunch",
        "price": 40
      },
      {
        "label": "Tulsi mala (2 ft)",
        "price": 80
      },
      {
        "label": "Tulsi mala (4 ft)",
        "price": 150
      }
    ],
    "stock": 35,
    "featured": false,
    "active": true,
    "tags": [
      "tulsi",
      "perumal",
      "krishna"
    ]
  },
  {
    "id": "archanai-flower-pack",
    "name": "Archanai flower pack",
    "slug": "archanai-flower-pack",
    "categoryId": "pooja-flowers",
    "description": "Mixed loose flowers in a leaf-lined pack, sized for one archanai at the temple.",
    "images": [],
    "price": 60,
    "compareAtPrice": null,
    "unit": "per pack",
    "options": [],
    "stock": 80,
    "featured": false,
    "active": true,
    "tags": [
      "archanai",
      "temple",
      "loose"
    ]
  },
  {
    "id": "red-hibiscus-sembaruthi",
    "name": "Red hibiscus (sembaruthi)",
    "slug": "red-hibiscus-sembaruthi",
    "categoryId": "pooja-flowers",
    "description": "Fresh red hibiscus for Amman, Durga and Ganesha pooja. Picked the same morning.",
    "images": [],
    "price": 50,
    "compareAtPrice": null,
    "unit": "per 10 flowers",
    "options": [
      {
        "label": "10 flowers",
        "price": 50
      },
      {
        "label": "25 flowers",
        "price": 110
      }
    ],
    "stock": 30,
    "featured": false,
    "active": true,
    "tags": [
      "hibiscus",
      "sembaruthi",
      "amman"
    ]
  },
  {
    "id": "weekly-pooja-subscription",
    "name": "Weekly pooja subscription",
    "slug": "weekly-pooja-subscription",
    "categoryId": "pooja-flowers",
    "description": "Seven mornings of fresh pooja flowers delivered to your door before 7 am. Tell us your preferences on WhatsApp.",
    "images": [],
    "price": 899,
    "compareAtPrice": 1050,
    "unit": "per week",
    "options": [
      {
        "label": "Standard",
        "price": 899
      },
      {
        "label": "Premium with lotus",
        "price": 1299
      }
    ],
    "stock": 15,
    "featured": false,
    "active": true,
    "tags": [
      "subscription",
      "daily",
      "delivery"
    ]
  },
  {
    "id": "marigold-pooja-garland",
    "name": "Marigold pooja garland",
    "slug": "marigold-pooja-garland",
    "categoryId": "garlands",
    "description": "Bright orange and yellow saamanthi garland, the everyday favourite for home deities and shop pooja.",
    "images": [],
    "price": 120,
    "compareAtPrice": null,
    "unit": "per piece",
    "options": [
      {
        "label": "2 ft",
        "price": 120
      },
      {
        "label": "3 ft",
        "price": 170
      },
      {
        "label": "4 ft",
        "price": 230
      }
    ],
    "stock": 50,
    "featured": true,
    "active": true,
    "tags": [
      "marigold",
      "saamanthi",
      "pooja"
    ]
  },
  {
    "id": "rose-petal-deity-garland",
    "name": "Rose petal deity garland",
    "slug": "rose-petal-deity-garland",
    "categoryId": "garlands",
    "description": "Tightly packed red rose petals with a jasmine border, for Amman, Murugan and Perumal on special days.",
    "images": [],
    "price": 450,
    "compareAtPrice": 520,
    "unit": "per piece",
    "options": [
      {
        "label": "2 ft",
        "price": 450
      },
      {
        "label": "3 ft",
        "price": 650
      }
    ],
    "stock": 18,
    "featured": true,
    "active": true,
    "tags": [
      "rose",
      "deity",
      "special"
    ]
  },
  {
    "id": "tulsi-jasmine-garland",
    "name": "Tulsi & jasmine garland",
    "slug": "tulsi-jasmine-garland",
    "categoryId": "garlands",
    "description": "Fragrant tulsi with Madurai jasmine, made for Perumal and Krishna.",
    "images": [],
    "price": 250,
    "compareAtPrice": null,
    "unit": "per piece",
    "options": [
      {
        "label": "2 ft",
        "price": 250
      },
      {
        "label": "3 ft",
        "price": 350
      }
    ],
    "stock": 20,
    "featured": false,
    "active": true,
    "tags": [
      "tulsi",
      "jasmine",
      "perumal"
    ]
  },
  {
    "id": "photo-frame-garland",
    "name": "Photo frame garland",
    "slug": "photo-frame-garland",
    "categoryId": "garlands",
    "description": "A neat sandalwood-coloured garland sized for photo frames of family elders and deities.",
    "images": [],
    "price": 90,
    "compareAtPrice": null,
    "unit": "per piece",
    "options": [
      {
        "label": "Small frame",
        "price": 90
      },
      {
        "label": "Large frame",
        "price": 140
      }
    ],
    "stock": 45,
    "featured": false,
    "active": true,
    "tags": [
      "photo frame",
      "remembrance"
    ]
  },
  {
    "id": "chief-guest-welcome-garland",
    "name": "Chief guest welcome garland",
    "slug": "chief-guest-welcome-garland",
    "categoryId": "garlands",
    "description": "Light rose and jasmine garland with a satin finish, to honour guests and speakers at functions.",
    "images": [],
    "price": 350,
    "compareAtPrice": null,
    "unit": "per piece",
    "options": [],
    "stock": 25,
    "featured": false,
    "active": true,
    "tags": [
      "welcome",
      "guest",
      "function"
    ]
  },
  {
    "id": "sampangi-tuberose-garland",
    "name": "Sampangi (tuberose) garland",
    "slug": "sampangi-tuberose-garland",
    "categoryId": "garlands",
    "description": "Creamy white tuberose garland with a few rose accents. Classic and long-lasting.",
    "images": [],
    "price": 380,
    "compareAtPrice": null,
    "unit": "per piece",
    "options": [
      {
        "label": "3 ft",
        "price": 380
      },
      {
        "label": "5 ft",
        "price": 620
      }
    ],
    "stock": 0,
    "featured": false,
    "active": true,
    "tags": [
      "tuberose",
      "sampangi"
    ]
  },
  {
    "id": "rose-jasmine-wedding-malai-pair",
    "name": "Rose & jasmine wedding malai (pair)",
    "slug": "rose-jasmine-wedding-malai-pair",
    "categoryId": "wedding-flowers",
    "description": "Our most-asked wedding pair. Deep red roses layered with Madurai jasmine and finished with a silk tassel. Strung the morning of your muhurtham so it stays fresh through the ceremony.",
    "images": [],
    "price": 3500,
    "compareAtPrice": 4000,
    "unit": "per pair",
    "options": [
      {
        "label": "Medium (5 ft)",
        "price": 3500
      },
      {
        "label": "Grand (6 ft)",
        "price": 4800
      }
    ],
    "stock": 12,
    "featured": true,
    "active": true,
    "tags": [
      "wedding",
      "rose",
      "jasmine",
      "malai"
    ]
  },
  {
    "id": "tuberose-rose-kalyana-malai-pair",
    "name": "Tuberose & rose kalyana malai (pair)",
    "slug": "tuberose-rose-kalyana-malai-pair",
    "categoryId": "wedding-flowers",
    "description": "White sampangi packed tight with rose accents. A classic South Indian look that photographs beautifully.",
    "images": [],
    "price": 3200,
    "compareAtPrice": null,
    "unit": "per pair",
    "options": [
      {
        "label": "Medium (5 ft)",
        "price": 3200
      },
      {
        "label": "Grand (6 ft)",
        "price": 4400
      }
    ],
    "stock": 10,
    "featured": true,
    "active": true,
    "tags": [
      "wedding",
      "tuberose",
      "kalyana malai"
    ]
  },
  {
    "id": "orchid-carnation-reception-garland-pair",
    "name": "Orchid & carnation reception garland (pair)",
    "slug": "orchid-carnation-reception-garland-pair",
    "categoryId": "wedding-flowers",
    "description": "Lighter and modern for receptions and engagements. Purple orchids with pastel carnations.",
    "images": [],
    "price": 4200,
    "compareAtPrice": null,
    "unit": "per pair",
    "options": [
      {
        "label": "Standard",
        "price": 4200
      },
      {
        "label": "Premium",
        "price": 5600
      }
    ],
    "stock": 8,
    "featured": false,
    "active": true,
    "tags": [
      "reception",
      "orchid",
      "engagement"
    ]
  },
  {
    "id": "bridal-jadai-full-length",
    "name": "Bridal jadai (full length)",
    "slug": "bridal-jadai-full-length",
    "categoryId": "wedding-flowers",
    "description": "Full-length bridal braid of jasmine and rose, finished with kundan-style flower brooches.",
    "images": [],
    "price": 1800,
    "compareAtPrice": 2100,
    "unit": "per piece",
    "options": [
      {
        "label": "Jasmine & rose",
        "price": 1800
      },
      {
        "label": "Jasmine & orchid",
        "price": 2400
      }
    ],
    "stock": 10,
    "featured": true,
    "active": true,
    "tags": [
      "bridal",
      "jadai",
      "jasmine"
    ]
  },
  {
    "id": "nichayathartham-flower-set",
    "name": "Nichayathartham flower set",
    "slug": "nichayathartham-flower-set",
    "categoryId": "wedding-flowers",
    "description": "Engagement set: a pair of light garlands, a hair string for the bride and a flower tray for the plate exchange.",
    "images": [],
    "price": 2200,
    "compareAtPrice": null,
    "unit": "per set",
    "options": [],
    "stock": 8,
    "featured": false,
    "active": true,
    "tags": [
      "engagement",
      "nichayathartham",
      "set"
    ]
  },
  {
    "id": "muhurtham-flower-tray-thattu",
    "name": "Muhurtham flower tray (thattu)",
    "slug": "muhurtham-flower-tray-thattu",
    "categoryId": "wedding-flowers",
    "description": "Decorated brass tray of loose rose, jasmine and lotus for the wedding rituals.",
    "images": [],
    "price": 650,
    "compareAtPrice": null,
    "unit": "per tray",
    "options": [],
    "stock": 14,
    "featured": false,
    "active": true,
    "tags": [
      "wedding",
      "tray",
      "thattu"
    ]
  },
  {
    "id": "classic-red-rose-bouquet",
    "name": "Classic red rose bouquet",
    "slug": "classic-red-rose-bouquet",
    "categoryId": "bouquets",
    "description": "Twelve long-stem red roses with seasonal fillers, wrapped in matte paper and tied with satin ribbon.",
    "images": [],
    "price": 699,
    "compareAtPrice": 799,
    "unit": "per bouquet",
    "options": [
      {
        "label": "12 roses",
        "price": 699
      },
      {
        "label": "24 roses",
        "price": 1199
      },
      {
        "label": "50 roses",
        "price": 2499
      }
    ],
    "stock": 25,
    "featured": true,
    "active": true,
    "tags": [
      "rose",
      "bouquet",
      "anniversary",
      "love"
    ]
  },
  {
    "id": "pastel-mixed-bouquet",
    "name": "Pastel mixed bouquet",
    "slug": "pastel-mixed-bouquet",
    "categoryId": "bouquets",
    "description": "Pink roses, carnations and white lilies in soft pastel wrapping. A gentle choice for birthdays and new mothers.",
    "images": [],
    "price": 849,
    "compareAtPrice": null,
    "unit": "per bouquet",
    "options": [],
    "stock": 18,
    "featured": false,
    "active": true,
    "tags": [
      "mixed",
      "birthday",
      "pastel"
    ]
  },
  {
    "id": "sunshine-gerbera-bouquet",
    "name": "Sunshine gerbera bouquet",
    "slug": "sunshine-gerbera-bouquet",
    "categoryId": "bouquets",
    "description": "Bright yellow and orange gerberas with green fillers to say congratulations or get well soon.",
    "images": [],
    "price": 549,
    "compareAtPrice": 649,
    "unit": "per bouquet",
    "options": [],
    "stock": 22,
    "featured": false,
    "active": true,
    "tags": [
      "gerbera",
      "congratulations",
      "get well"
    ]
  },
  {
    "id": "purple-orchid-bouquet",
    "name": "Purple orchid bouquet",
    "slug": "purple-orchid-bouquet",
    "categoryId": "bouquets",
    "description": "Imported purple orchid stems arranged with eucalyptus. Elegant and long-lasting.",
    "images": [],
    "price": 1499,
    "compareAtPrice": null,
    "unit": "per bouquet",
    "options": [],
    "stock": 10,
    "featured": false,
    "active": true,
    "tags": [
      "orchid",
      "premium",
      "corporate"
    ]
  },
  {
    "id": "white-lily-rose-bouquet",
    "name": "White lily & rose bouquet",
    "slug": "white-lily-rose-bouquet",
    "categoryId": "bouquets",
    "description": "White Asiatic lilies with white roses, a calm arrangement for thanks, sympathy and respect.",
    "images": [],
    "price": 999,
    "compareAtPrice": null,
    "unit": "per bouquet",
    "options": [],
    "stock": 12,
    "featured": false,
    "active": true,
    "tags": [
      "lily",
      "white",
      "sympathy"
    ]
  },
  {
    "id": "rose-flower-box",
    "name": "Rose flower box",
    "slug": "rose-flower-box",
    "categoryId": "bouquets",
    "description": "Red and pink roses set in a round keepsake box. Ready to gift, no vase needed.",
    "images": [],
    "price": 1299,
    "compareAtPrice": 1499,
    "unit": "per box",
    "options": [
      {
        "label": "16 roses",
        "price": 1299
      },
      {
        "label": "30 roses",
        "price": 2199
      }
    ],
    "stock": 15,
    "featured": false,
    "active": true,
    "tags": [
      "box",
      "rose",
      "gift"
    ]
  },
  {
    "id": "mango-leaf-marigold-thoranam",
    "name": "Mango leaf & marigold thoranam",
    "slug": "mango-leaf-marigold-thoranam",
    "categoryId": "event-decoration",
    "description": "Fresh mango leaves and marigold strung for the main door. Made for housewarmings, festivals and auspicious days.",
    "images": [],
    "price": 600,
    "compareAtPrice": null,
    "unit": "per door",
    "options": [
      {
        "label": "Single door (4 ft)",
        "price": 600
      },
      {
        "label": "Double door (7 ft)",
        "price": 950
      }
    ],
    "stock": 20,
    "featured": true,
    "active": true,
    "tags": [
      "thoranam",
      "housewarming",
      "door",
      "marigold"
    ]
  },
  {
    "id": "wedding-car-decoration",
    "name": "Wedding car decoration",
    "slug": "wedding-car-decoration",
    "categoryId": "event-decoration",
    "description": "Front bonnet heart in roses with side strings of jasmine and orchid. Fitted at your venue.",
    "images": [],
    "price": 3500,
    "compareAtPrice": null,
    "unit": "per car",
    "options": [
      {
        "label": "Classic",
        "price": 3500
      },
      {
        "label": "Premium",
        "price": 5500
      }
    ],
    "stock": 6,
    "featured": false,
    "active": true,
    "tags": [
      "car",
      "wedding",
      "decoration"
    ]
  },
  {
    "id": "mandap-flower-decoration",
    "name": "Mandap flower decoration",
    "slug": "mandap-flower-decoration",
    "categoryId": "event-decoration",
    "description": "Four-pillar mandap dressed in marigold, rose and jasmine strings with a hanging canopy. Price includes setup.",
    "images": [],
    "price": 18000,
    "compareAtPrice": null,
    "unit": "per mandap",
    "options": [
      {
        "label": "Simple",
        "price": 18000
      },
      {
        "label": "Grand",
        "price": 32000
      }
    ],
    "stock": 3,
    "featured": false,
    "active": true,
    "tags": [
      "mandap",
      "wedding",
      "stage"
    ]
  },
  {
    "id": "stage-backdrop-decoration",
    "name": "Stage backdrop decoration",
    "slug": "stage-backdrop-decoration",
    "categoryId": "event-decoration",
    "description": "Flower wall and side arrangements for receptions, birthdays and seemantham. Colours matched to your theme.",
    "images": [],
    "price": 12500,
    "compareAtPrice": null,
    "unit": "per stage",
    "options": [
      {
        "label": "Standard (10 ft)",
        "price": 12500
      },
      {
        "label": "Large (16 ft)",
        "price": 21000
      }
    ],
    "stock": 4,
    "featured": false,
    "active": true,
    "tags": [
      "stage",
      "backdrop",
      "reception"
    ]
  },
  {
    "id": "entrance-arch-with-marigold-strings",
    "name": "Entrance arch with marigold strings",
    "slug": "entrance-arch-with-marigold-strings",
    "categoryId": "event-decoration",
    "description": "Hanging marigold and jasmine strings across the entrance, with rose clusters at the corners.",
    "images": [],
    "price": 4500,
    "compareAtPrice": null,
    "unit": "per entrance",
    "options": [],
    "stock": 5,
    "featured": false,
    "active": true,
    "tags": [
      "entrance",
      "arch",
      "marigold"
    ]
  },
  {
    "id": "housewarming-gruhapravesam-decor-package",
    "name": "Housewarming (gruhapravesam) decor package",
    "slug": "housewarming-gruhapravesam-decor-package",
    "categoryId": "event-decoration",
    "description": "Door thoranam, pooja room garlands, kalasam flowers and rangoli petals in one package.",
    "images": [],
    "price": 2999,
    "compareAtPrice": 3499,
    "unit": "per package",
    "options": [],
    "stock": 8,
    "featured": false,
    "active": true,
    "tags": [
      "housewarming",
      "gruhapravesam",
      "package"
    ]
  },
  {
    "id": "madurai-malli-string",
    "name": "Madurai malli string",
    "slug": "madurai-malli-string",
    "categoryId": "jasmine-hair-flowers",
    "description": "The famous Madurai jasmine, buds strung tight so they open slowly through the evening.",
    "images": [],
    "price": 60,
    "compareAtPrice": null,
    "unit": "per mozham",
    "options": [
      {
        "label": "1 mozham",
        "price": 60
      },
      {
        "label": "5 mozham",
        "price": 280
      },
      {
        "label": "10 mozham",
        "price": 540
      }
    ],
    "stock": 100,
    "featured": true,
    "active": true,
    "tags": [
      "jasmine",
      "malli",
      "madurai",
      "mozham"
    ]
  },
  {
    "id": "mullai-string",
    "name": "Mullai string",
    "slug": "mullai-string",
    "categoryId": "jasmine-hair-flowers",
    "description": "Delicate mullai jasmine with a lighter fragrance, perfect for daily wear.",
    "images": [],
    "price": 50,
    "compareAtPrice": null,
    "unit": "per mozham",
    "options": [
      {
        "label": "1 mozham",
        "price": 50
      },
      {
        "label": "5 mozham",
        "price": 230
      }
    ],
    "stock": 80,
    "featured": false,
    "active": true,
    "tags": [
      "mullai",
      "jasmine",
      "daily"
    ]
  },
  {
    "id": "kanakambaram-malli-string",
    "name": "Kanakambaram & malli string",
    "slug": "kanakambaram-malli-string",
    "categoryId": "jasmine-hair-flowers",
    "description": "Orange kanakambaram woven with jasmine, a traditional favourite for festivals.",
    "images": [],
    "price": 70,
    "compareAtPrice": null,
    "unit": "per mozham",
    "options": [],
    "stock": 60,
    "featured": false,
    "active": true,
    "tags": [
      "kanakambaram",
      "festival"
    ]
  },
  {
    "id": "rose-jasmine-veni",
    "name": "Rose & jasmine veni",
    "slug": "rose-jasmine-veni",
    "categoryId": "jasmine-hair-flowers",
    "description": "Ready-to-pin circular veni of jasmine with rose centre, for functions and dance.",
    "images": [],
    "price": 220,
    "compareAtPrice": null,
    "unit": "per piece",
    "options": [],
    "stock": 30,
    "featured": false,
    "active": true,
    "tags": [
      "veni",
      "rose",
      "dance"
    ]
  },
  {
    "id": "jasmine-gajra-pair",
    "name": "Jasmine gajra (pair)",
    "slug": "jasmine-gajra-pair",
    "categoryId": "jasmine-hair-flowers",
    "description": "Round gajra bun wraps in jasmine, sold in pairs.",
    "images": [],
    "price": 90,
    "compareAtPrice": null,
    "unit": "per pair",
    "options": [],
    "stock": 45,
    "featured": false,
    "active": true,
    "tags": [
      "gajra",
      "jasmine",
      "pair"
    ]
  },
  {
    "id": "bharatanatyam-flower-set",
    "name": "Bharatanatyam flower set",
    "slug": "bharatanatyam-flower-set",
    "categoryId": "jasmine-hair-flowers",
    "description": "Complete set for dance: jadai, veni and side buns in jasmine and kanakambaram.",
    "images": [],
    "price": 950,
    "compareAtPrice": null,
    "unit": "per set",
    "options": [],
    "stock": 9,
    "featured": false,
    "active": true,
    "tags": [
      "dance",
      "bharatanatyam",
      "set"
    ]
  },
  {
    "id": "rose-petals",
    "name": "Rose petals",
    "slug": "rose-petals",
    "categoryId": "loose-flowers",
    "description": "Fresh red rose petals for archanai, welcomes and decoration.",
    "images": [],
    "price": 150,
    "compareAtPrice": null,
    "unit": "per 250 g",
    "options": [
      {
        "label": "250 g",
        "price": 150
      },
      {
        "label": "1 kg",
        "price": 520
      }
    ],
    "stock": 40,
    "featured": false,
    "active": true,
    "tags": [
      "rose",
      "petals"
    ]
  },
  {
    "id": "loose-marigold",
    "name": "Loose marigold",
    "slug": "loose-marigold",
    "categoryId": "loose-flowers",
    "description": "Orange and yellow marigold by weight, for garlands, rangoli and decoration.",
    "images": [],
    "price": 120,
    "compareAtPrice": null,
    "unit": "per kg",
    "options": [
      {
        "label": "1 kg",
        "price": 120
      },
      {
        "label": "5 kg",
        "price": 560
      }
    ],
    "stock": 50,
    "featured": false,
    "active": true,
    "tags": [
      "marigold",
      "loose",
      "rangoli"
    ]
  },
  {
    "id": "loose-jasmine-buds",
    "name": "Loose jasmine buds",
    "slug": "loose-jasmine-buds",
    "categoryId": "loose-flowers",
    "description": "Unstrung Madurai jasmine buds, for those who like to string at home.",
    "images": [],
    "price": 180,
    "compareAtPrice": null,
    "unit": "per 250 g",
    "options": [
      {
        "label": "100 g",
        "price": 80
      },
      {
        "label": "250 g",
        "price": 180
      }
    ],
    "stock": 30,
    "featured": false,
    "active": true,
    "tags": [
      "jasmine",
      "buds"
    ]
  },
  {
    "id": "chrysanthemum-sevanthi",
    "name": "Chrysanthemum (sevanthi)",
    "slug": "chrysanthemum-sevanthi",
    "categoryId": "loose-flowers",
    "description": "Yellow and white sevanthi flowers, long-lasting and great for bulk decoration.",
    "images": [],
    "price": 140,
    "compareAtPrice": null,
    "unit": "per kg",
    "options": [],
    "stock": 35,
    "featured": false,
    "active": true,
    "tags": [
      "sevanthi",
      "chrysanthemum"
    ]
  },
  {
    "id": "arali-nerium-flowers",
    "name": "Arali (nerium) flowers",
    "slug": "arali-nerium-flowers",
    "categoryId": "loose-flowers",
    "description": "Pink and white arali, a temple favourite for Amman and Shiva pooja.",
    "images": [],
    "price": 90,
    "compareAtPrice": null,
    "unit": "per 250 g",
    "options": [],
    "stock": 0,
    "featured": false,
    "active": true,
    "tags": [
      "arali",
      "temple"
    ]
  },
  {
    "id": "rangoli-petal-mix",
    "name": "Rangoli petal mix",
    "slug": "rangoli-petal-mix",
    "categoryId": "loose-flowers",
    "description": "Pre-sorted colour petals (marigold, rose, sevanthi, leaves) for a medium flower rangoli.",
    "images": [],
    "price": 350,
    "compareAtPrice": 399,
    "unit": "per pack",
    "options": [
      {
        "label": "Medium (3 ft)",
        "price": 350
      },
      {
        "label": "Large (5 ft)",
        "price": 600
      }
    ],
    "stock": 20,
    "featured": false,
    "active": true,
    "tags": [
      "rangoli",
      "petals",
      "festival"
    ]
  },
  {
    "id": "varalakshmi-vratham-flower-kit",
    "name": "Varalakshmi Vratham flower kit",
    "slug": "varalakshmi-vratham-flower-kit",
    "categoryId": "festival-specials",
    "description": "Everything for the vratham: lotus, rose garland for Amman, jasmine strings, tulsi and loose flowers.",
    "images": [],
    "price": 799,
    "compareAtPrice": 950,
    "unit": "per kit",
    "options": [],
    "stock": 25,
    "featured": true,
    "active": true,
    "tags": [
      "varalakshmi",
      "vratham",
      "lotus"
    ]
  },
  {
    "id": "navaratri-golu-flower-pack",
    "name": "Navaratri golu flower pack",
    "slug": "navaratri-golu-flower-pack",
    "categoryId": "festival-specials",
    "description": "Nine days of fresh flowers for golu and evening pooja, delivered on day one with a refill on day five.",
    "images": [],
    "price": 1199,
    "compareAtPrice": null,
    "unit": "per pack",
    "options": [],
    "stock": 15,
    "featured": false,
    "active": true,
    "tags": [
      "navaratri",
      "golu"
    ]
  },
  {
    "id": "diwali-door-pooja-set",
    "name": "Diwali door & pooja set",
    "slug": "diwali-door-pooja-set",
    "categoryId": "festival-specials",
    "description": "Door thoranam, Lakshmi garland and rangoli petals for Diwali morning.",
    "images": [],
    "price": 999,
    "compareAtPrice": 1199,
    "unit": "per set",
    "options": [],
    "stock": 20,
    "featured": false,
    "active": true,
    "tags": [
      "diwali",
      "lakshmi",
      "thoranam"
    ]
  },
  {
    "id": "karthigai-deepam-flower-set",
    "name": "Karthigai Deepam flower set",
    "slug": "karthigai-deepam-flower-set",
    "categoryId": "festival-specials",
    "description": "Marigold strings and loose flowers to decorate the lamps and doorway.",
    "images": [],
    "price": 499,
    "compareAtPrice": null,
    "unit": "per set",
    "options": [],
    "stock": 20,
    "featured": false,
    "active": true,
    "tags": [
      "karthigai",
      "deepam"
    ]
  },
  {
    "id": "pongal-kolam-pooja-flowers",
    "name": "Pongal kolam & pooja flowers",
    "slug": "pongal-kolam-pooja-flowers",
    "categoryId": "festival-specials",
    "description": "Sugarcane-day special: marigold garland, loose flowers for the kolam and a mango-leaf thoranam.",
    "images": [],
    "price": 649,
    "compareAtPrice": null,
    "unit": "per set",
    "options": [],
    "stock": 20,
    "featured": false,
    "active": true,
    "tags": [
      "pongal",
      "kolam",
      "festival"
    ]
  },
  {
    "id": "ganesh-chaturthi-flower-pack",
    "name": "Ganesh Chaturthi flower pack",
    "slug": "ganesh-chaturthi-flower-pack",
    "categoryId": "festival-specials",
    "description": "Arugampul, erukkam garland, red hibiscus and marigold for Vinayagar pooja.",
    "images": [],
    "price": 399,
    "compareAtPrice": null,
    "unit": "per pack",
    "options": [],
    "stock": 25,
    "featured": false,
    "active": true,
    "tags": [
      "ganesh",
      "vinayagar",
      "chaturthi"
    ]
  }
];

export const products: Product[] = productRows.map((p, i) => ({ ...p, updatedAt: ago(i * 3) }));

const enquiryRows: Omit<Enquiry, "createdAt">[] = [
  {
    "id": "enq-1",
    "code": "VF-261207-6305",
    "items": [
      {
        "productId": "rose-jasmine-wedding-malai-pair",
        "name": "Rose & jasmine wedding malai (pair)",
        "slug": "rose-jasmine-wedding-malai-pair",
        "option": "Grand (6 ft)",
        "price": 4800,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "bridal-jadai-full-length",
        "name": "Bridal jadai (full length)",
        "slug": "bridal-jadai-full-length",
        "option": "Jasmine & rose",
        "price": 1800,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "madurai-malli-string",
        "name": "Madurai malli string",
        "slug": "madurai-malli-string",
        "option": "10 mozham",
        "price": 540,
        "qty": 2,
        "image": ""
      }
    ],
    "total": 7680,
    "customer": {
      "name": "Lakshmi Narayanan",
      "phone": "+91 98401 23456",
      "neededOn": "",
      "area": "Anna Nagar",
      "notes": "Muhurtham at 7:30 am, please deliver by 6 am."
    },
    "status": "new",
    "adminNote": ""
  },
  {
    "id": "enq-2",
    "code": "VF-261207-3471",
    "items": [
      {
        "productId": "daily-pooja-flower-kit",
        "name": "Daily pooja flower kit",
        "slug": "daily-pooja-flower-kit",
        "option": "Family",
        "price": 249,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "fresh-lotus-thamarai",
        "name": "Fresh lotus (thamarai)",
        "slug": "fresh-lotus-thamarai",
        "option": "Bunch of 5",
        "price": 130,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 379,
    "customer": {
      "name": "Priya Subramanian",
      "phone": "+91 97890 44521",
      "neededOn": "",
      "area": "T. Nagar",
      "notes": ""
    },
    "status": "new",
    "adminNote": ""
  },
  {
    "id": "enq-3",
    "code": "VF-261207-7468",
    "items": [
      {
        "productId": "classic-red-rose-bouquet",
        "name": "Classic red rose bouquet",
        "slug": "classic-red-rose-bouquet",
        "option": "24 roses",
        "price": 1199,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 1199,
    "customer": {
      "name": "Karthik Raman",
      "phone": "+91 99620 18734",
      "neededOn": "",
      "area": "Velachery",
      "notes": "Can you add a card saying Happy Anniversary Amma & Appa?"
    },
    "status": "new",
    "adminNote": ""
  },
  {
    "id": "enq-4",
    "code": "VF-261207-1791",
    "items": [
      {
        "productId": "mango-leaf-marigold-thoranam",
        "name": "Mango leaf & marigold thoranam",
        "slug": "mango-leaf-marigold-thoranam",
        "option": "Double door (7 ft)",
        "price": 950,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "housewarming-gruhapravesam-decor-package",
        "name": "Housewarming (gruhapravesam) decor package",
        "slug": "housewarming-gruhapravesam-decor-package",
        "option": null,
        "price": 2999,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "rangoli-petal-mix",
        "name": "Rangoli petal mix",
        "slug": "rangoli-petal-mix",
        "option": "Large (5 ft)",
        "price": 600,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 4549,
    "customer": {
      "name": "Meena Sundaram",
      "phone": "+91 94440 67210",
      "neededOn": "",
      "area": "Mylapore",
      "notes": "Gruhapravesam on Sunday morning."
    },
    "status": "contacted",
    "adminNote": "Called, asked for photo of last year's work."
  },
  {
    "id": "enq-5",
    "code": "VF-261207-2186",
    "items": [
      {
        "productId": "mandap-flower-decoration",
        "name": "Mandap flower decoration",
        "slug": "mandap-flower-decoration",
        "option": "Grand",
        "price": 32000,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "wedding-car-decoration",
        "name": "Wedding car decoration",
        "slug": "wedding-car-decoration",
        "option": "Premium",
        "price": 5500,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "tuberose-rose-kalyana-malai-pair",
        "name": "Tuberose & rose kalyana malai (pair)",
        "slug": "tuberose-rose-kalyana-malai-pair",
        "option": "Grand (6 ft)",
        "price": 4400,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 41900,
    "customer": {
      "name": "Arjun Venkatesh",
      "phone": "+91 90031 55892",
      "neededOn": "",
      "area": "Adyar",
      "notes": "Reception theme is white and pink."
    },
    "status": "confirmed",
    "adminNote": "Advance received on GPay."
  },
  {
    "id": "enq-6",
    "code": "VF-261206-9779",
    "items": [
      {
        "productId": "varalakshmi-vratham-flower-kit",
        "name": "Varalakshmi Vratham flower kit",
        "slug": "varalakshmi-vratham-flower-kit",
        "option": null,
        "price": 799,
        "qty": 2,
        "image": ""
      },
      {
        "productId": "marigold-pooja-garland",
        "name": "Marigold pooja garland",
        "slug": "marigold-pooja-garland",
        "option": "3 ft",
        "price": 170,
        "qty": 2,
        "image": ""
      }
    ],
    "total": 1938,
    "customer": {
      "name": "Divya Ramesh",
      "phone": "+91 98845 30217",
      "neededOn": "",
      "area": "Tambaram",
      "notes": ""
    },
    "status": "new",
    "adminNote": ""
  },
  {
    "id": "enq-7",
    "code": "VF-261206-2542",
    "items": [
      {
        "productId": "weekly-pooja-subscription",
        "name": "Weekly pooja subscription",
        "slug": "weekly-pooja-subscription",
        "option": "Premium with lotus",
        "price": 1299,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 1299,
    "customer": {
      "name": "Suresh Kumar",
      "phone": "+91 96000 72145",
      "neededOn": "",
      "area": "Porur",
      "notes": "Please ring the bell twice, elderly parents at home."
    },
    "status": "confirmed",
    "adminNote": "Started Monday."
  },
  {
    "id": "enq-8",
    "code": "VF-261206-6991",
    "items": [
      {
        "productId": "pastel-mixed-bouquet",
        "name": "Pastel mixed bouquet",
        "slug": "pastel-mixed-bouquet",
        "option": null,
        "price": 849,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "rose-flower-box",
        "name": "Rose flower box",
        "slug": "rose-flower-box",
        "option": "16 roses",
        "price": 1299,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 2148,
    "customer": {
      "name": "Anitha Balaji",
      "phone": "+91 98410 88123",
      "neededOn": "",
      "area": "Nungambakkam",
      "notes": "Birthday surprise, deliver after 6 pm."
    },
    "status": "contacted",
    "adminNote": "Asked to confirm card text."
  },
  {
    "id": "enq-9",
    "code": "VF-261205-1950",
    "items": [
      {
        "productId": "rose-petal-deity-garland",
        "name": "Rose petal deity garland",
        "slug": "rose-petal-deity-garland",
        "option": "3 ft",
        "price": 650,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "archanai-flower-pack",
        "name": "Archanai flower pack",
        "slug": "archanai-flower-pack",
        "option": null,
        "price": 60,
        "qty": 3,
        "image": ""
      }
    ],
    "total": 830,
    "customer": {
      "name": "Vignesh Murugan",
      "phone": "+91 81223 40961",
      "neededOn": "",
      "area": "Chromepet",
      "notes": ""
    },
    "status": "completed",
    "adminNote": "Delivered on time."
  },
  {
    "id": "enq-10",
    "code": "VF-261204-9313",
    "items": [
      {
        "productId": "bharatanatyam-flower-set",
        "name": "Bharatanatyam flower set",
        "slug": "bharatanatyam-flower-set",
        "option": null,
        "price": 950,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "jasmine-gajra-pair",
        "name": "Jasmine gajra (pair)",
        "slug": "jasmine-gajra-pair",
        "option": null,
        "price": 90,
        "qty": 2,
        "image": ""
      }
    ],
    "total": 1130,
    "customer": {
      "name": "Kavya Iyer",
      "phone": "+91 99401 22786",
      "neededOn": "",
      "area": "Besant Nagar",
      "notes": "For my daughter's arangetram."
    },
    "status": "completed",
    "adminNote": "Delivered, customer happy."
  },
  {
    "id": "enq-11",
    "code": "VF-261203-4517",
    "items": [
      {
        "productId": "photo-frame-garland",
        "name": "Photo frame garland",
        "slug": "photo-frame-garland",
        "option": "Large frame",
        "price": 140,
        "qty": 2,
        "image": ""
      },
      {
        "productId": "rose-petals",
        "name": "Rose petals",
        "slug": "rose-petals",
        "option": "1 kg",
        "price": 520,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 800,
    "customer": {
      "name": "Ramesh Chandran",
      "phone": "+91 94442 19057",
      "neededOn": "",
      "area": "Kodambakkam",
      "notes": ""
    },
    "status": "completed",
    "adminNote": "Delivered."
  },
  {
    "id": "enq-12",
    "code": "VF-261202-1614",
    "items": [
      {
        "productId": "stage-backdrop-decoration",
        "name": "Stage backdrop decoration",
        "slug": "stage-backdrop-decoration",
        "option": "Standard (10 ft)",
        "price": 12500,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "chief-guest-welcome-garland",
        "name": "Chief guest welcome garland",
        "slug": "chief-guest-welcome-garland",
        "option": null,
        "price": 350,
        "qty": 6,
        "image": ""
      }
    ],
    "total": 14600,
    "customer": {
      "name": "Deepa Krishnan",
      "phone": "+91 97104 63328",
      "neededOn": "",
      "area": "Ashok Nagar",
      "notes": "Company annual day function."
    },
    "status": "cancelled",
    "adminNote": "Function postponed."
  },
  {
    "id": "enq-13",
    "code": "VF-261201-2408",
    "items": [
      {
        "productId": "ganesh-chaturthi-flower-pack",
        "name": "Ganesh Chaturthi flower pack",
        "slug": "ganesh-chaturthi-flower-pack",
        "option": null,
        "price": 399,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "red-hibiscus-sembaruthi",
        "name": "Red hibiscus (sembaruthi)",
        "slug": "red-hibiscus-sembaruthi",
        "option": "25 flowers",
        "price": 110,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 509,
    "customer": {
      "name": "Harini Srinivasan",
      "phone": "+91 90801 77412",
      "neededOn": "",
      "area": "Perambur",
      "notes": ""
    },
    "status": "completed",
    "adminNote": "Delivered."
  },
  {
    "id": "enq-14",
    "code": "VF-2612-1-8104",
    "items": [
      {
        "productId": "nichayathartham-flower-set",
        "name": "Nichayathartham flower set",
        "slug": "nichayathartham-flower-set",
        "option": null,
        "price": 2200,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "muhurtham-flower-tray-thattu",
        "name": "Muhurtham flower tray (thattu)",
        "slug": "muhurtham-flower-tray-thattu",
        "option": null,
        "price": 650,
        "qty": 2,
        "image": ""
      }
    ],
    "total": 3500,
    "customer": {
      "name": "Ganesh Pillai",
      "phone": "+91 98848 51290",
      "neededOn": "",
      "area": "Saidapet",
      "notes": "Engagement at the bride's house."
    },
    "status": "confirmed",
    "adminNote": "Advance received."
  },
  {
    "id": "enq-15",
    "code": "VF-2612-2-7851",
    "items": [
      {
        "productId": "purple-orchid-bouquet",
        "name": "Purple orchid bouquet",
        "slug": "purple-orchid-bouquet",
        "option": null,
        "price": 1499,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 1499,
    "customer": {
      "name": "Sangeetha Rajan",
      "phone": "+91 99529 03845",
      "neededOn": "",
      "area": "Pallikaranai",
      "notes": "Corporate gift for a client."
    },
    "status": "completed",
    "adminNote": "Delivered."
  },
  {
    "id": "enq-16",
    "code": "VF-2612-5-2144",
    "items": [
      {
        "productId": "diwali-door-pooja-set",
        "name": "Diwali door & pooja set",
        "slug": "diwali-door-pooja-set",
        "option": null,
        "price": 999,
        "qty": 1,
        "image": ""
      },
      {
        "productId": "loose-marigold",
        "name": "Loose marigold",
        "slug": "loose-marigold",
        "option": "5 kg",
        "price": 560,
        "qty": 1,
        "image": ""
      }
    ],
    "total": 1559,
    "customer": {
      "name": "Mohan Raj",
      "phone": "+91 96770 14588",
      "neededOn": "",
      "area": "Vadapalani",
      "notes": ""
    },
    "status": "completed",
    "adminNote": "Delivered."
  }
];

const enquiryTimes: { status: Enquiry["status"]; hoursAgo: number; neededInDays: number }[] = [
  {
    "status": "new",
    "hoursAgo": 0.4,
    "neededInDays": 2
  },
  {
    "status": "new",
    "hoursAgo": 1.5,
    "neededInDays": 1
  },
  {
    "status": "new",
    "hoursAgo": 3,
    "neededInDays": 0
  },
  {
    "status": "contacted",
    "hoursAgo": 6,
    "neededInDays": 3
  },
  {
    "status": "confirmed",
    "hoursAgo": 10,
    "neededInDays": 30
  },
  {
    "status": "new",
    "hoursAgo": 20,
    "neededInDays": 5
  },
  {
    "status": "confirmed",
    "hoursAgo": 28,
    "neededInDays": 1
  },
  {
    "status": "contacted",
    "hoursAgo": 40,
    "neededInDays": 0
  },
  {
    "status": "completed",
    "hoursAgo": 55,
    "neededInDays": -1
  },
  {
    "status": "completed",
    "hoursAgo": 70,
    "neededInDays": -2
  },
  {
    "status": "completed",
    "hoursAgo": 96,
    "neededInDays": -3
  },
  {
    "status": "cancelled",
    "hoursAgo": 120,
    "neededInDays": -4
  },
  {
    "status": "completed",
    "hoursAgo": 150,
    "neededInDays": -6
  },
  {
    "status": "confirmed",
    "hoursAgo": 190,
    "neededInDays": -7
  },
  {
    "status": "completed",
    "hoursAgo": 230,
    "neededInDays": -9
  },
  {
    "status": "completed",
    "hoursAgo": 300,
    "neededInDays": -12
  }
];

/** Reference codes follow the live format: VF-YYMMDD-NNNN (IST date). */
const ymd = (iso: string) => new Date(new Date(iso).getTime() + 5.5 * HOUR).toISOString().slice(2, 10).replace(/-/g, "");

export const enquiries: Enquiry[] = enquiryRows.map((e, i) => {
  const createdAt = ago(enquiryTimes[i].hoursAgo);
  return {
    ...e,
    code: `VF-${ymd(createdAt)}-${e.code.slice(-4)}`,
    status: enquiryTimes[i].status,
    customer: { ...e.customer, neededOn: inDays(enquiryTimes[i].neededInDays) },
    createdAt,
  };
});
