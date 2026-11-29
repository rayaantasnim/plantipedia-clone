/* ============================================================
   PLANTIPEDIA
   Central JavaScript Application
   Version 2.0

   Features:
   - Centralized plant database
   - Intelligent search
   - Live suggestions
   - Keyboard navigation
   - Automatic plant cards
   - Category filtering
   - Responsive navigation
   - Accessibility improvements
============================================================ */


/* ============================================================
   01. PLANT DATABASE
============================================================ */

const PlantDatabase = [

    {
        id: 1,
        name: "Ixora",
        scientificName: "Ixora coccinea",
        synonyms: [
            "jungle geranium",
            "jungle flame",
            "flame of the woods",
            "rangan"
        ],
        category: "Flowering Shrub",
        description: "A tropical evergreen shrub known for its dense clusters of colourful flowers.",
        image: "https://images.pexels.com/photos/30122830/pexels-photo-30122830.jpeg",
        file: "plants/ixora.html",
        featured: true
    },

    {
        id: 2,
        name: "Mango",
        scientificName: "Mangifera indica",
        synonyms: [
            "mango tree",
            "aam",
            "mango plant"
        ],
        category: "Fruit Tree",
        description: "A tropical evergreen tree cultivated for its delicious edible fruits.",
        image: "https://images.pexels.com/photos/918643/pexels-photo-918643.jpeg",
        file: "plants/mango.html",
        featured: true
    },

    {
        id: 3,
        name: "Marigold",
        scientificName: "Tagetes",
        synonyms: [
            "genda",
            "genda phool",
            "african marigold",
            "tagetes"
        ],
        category: "Flowering Plant",
        description: "A popular flowering plant recognized for its bright orange and yellow flowers.",
        image: "https://images.pexels.com/photos/1076607/pexels-photo-1076607.jpeg",
        file: "plants/marigold.html",
        featured: true
    },

    {
        id: 4,
        name: "Periwinkle",
        scientificName: "Catharanthus roseus",
        synonyms: [
            "sadabahar",
            "vinca",
            "madagascar periwinkle",
            "nayantara"
        ],
        category: "Flowering Plant",
        description: "A tropical perennial plant known for its attractive pink and white flowers.",
        image: "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg",
        file: "plants/periwinkle.html",
        featured: true
    },

    {
        id: 5,
        name: "Rose",
        scientificName: "Rosa",
        synonyms: [
            "roses",
            "garden rose",
            "rose plant"
        ],
        category: "Flowering Shrub",
        description: "A famous flowering plant cultivated for its beautiful and fragrant flowers.",
        image: "https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg",
        file: "plants/rose.html",
        featured: true
    },

    {
        id: 6,
        name: "Sunflower",
        scientificName: "Helianthus annuus",
        synonyms: [
            "sun flower",
            "common sunflower"
        ],
        category: "Flowering Plant",
        description: "An annual flowering plant known for its large flower heads and edible seeds.",
        image: "https://images.pexels.com/photos/46216/sunflower-flowers-beautiful-yellow-46216.jpeg",
        file: "plants/sunflower.html",
        featured: true
    },

    {
        id: 7,
        name: "Hibiscus",
        scientificName: "Hibiscus rosa-sinensis",
        synonyms: [
            "hibiscus flower",
            "hibiscus plant",
            "joba",
            "china rose"
        ],
        category: "Flowering Shrub",
        description: "An evergreen tropical shrub known for its large, colourful flowers.",
        image: "https://images.pexels.com/photos/13339812/pexels-photo-13339812.jpeg",
        file: "plants/hibiscus.html",
        featured: true
    },

    {
        id: 8,
        name: "Jasmine",
        scientificName: "Jasminum sambac",
        synonyms: [
            "jasmine flower",
            "jasmine plant",
            "beli",
            "mogra",
            "arabian jasmine"
        ],
        category: "Flowering Shrub",
        description: "A fragrant flowering shrub widely cultivated for its beautiful white flowers.",
        image: "https://images.pexels.com/photos/8438328/pexels-photo-8438328.jpeg",
        file: "plants/jasmine.html",
        featured: true
    },

    {
        id: 9,
        name: "Dahlia",
        scientificName: "Dahlia pinnata",
        synonyms: [
            "dahlia flower",
            "dahlia plant"
        ],
        category: "Flowering Plant",
        description: "A tuberous perennial plant known for its large and colourful flower heads.",
        image: "https://images.pexels.com/photos/36449814/pexels-photo-36449814.jpeg",
        file: "plants/dahlia.html",
        featured: true
    },

    {
        id: 10,
        name: "Bougainvillea",
        scientificName: "Bougainvillea glabra",
        synonyms: [
            "bougainvillea flower",
            "bougainvillea plant",
            "paper flower",
            "boganbel"
        ],
        category: "Flowering Climber",
        description: "A woody ornamental climber known for its brilliant and colourful flower-like bracts.",
        image: "https://images.pexels.com/photos/14817403/pexels-photo-14817403.jpeg",
        file: "plants/bougainvillea.html",
        featured: true
    },

    {
        id: 11,
        name: "Chrysanthemum",
        scientificName: "Chrysanthemum × morifolium",
        synonyms: [
            "chrysanthemum flower",
            "chrysanthemum plant",
            "mum",
            "garden mum"
        ],
        category: "Flowering Plant",
        description: "A popular ornamental perennial cultivated for its colourful and diverse flower forms.",
        image: "https://images.pexels.com/photos/2795605/pexels-photo-2795605.jpeg",
        file: "plants/chrysanthemum.html",
        featured: true
    },
        // 12. Lotus
    {
        id: 12,
        name: "Lotus",
        scientificName: "Nelumbo nucifera",
        synonyms: ["Sacred Lotus", "Indian Lotus", "Padma"],
        category: "Aquatic Plant",
        description: "A beautiful aquatic plant with large floating leaves and distinctive flowers.",
        image: "",
        file: "Plants/lotus.html",
        featured: false
    },

    // 13. Water Lily
    {
        id: 13,
        name: "Water Lily",
        scientificName: "Nymphaea nouchali",
        synonyms: ["Blue Water Lily", "Shapla", "Nymphaea"],
        category: "Aquatic Plant",
        description: "An aquatic flowering plant with floating leaves and attractive flowers.",
        image: "",
        file: "Plants/water-lily.html",
        featured: false
    },

    // 14. Tulip
    {
        id: 14,
        name: "Tulip",
        scientificName: "Tulipa gesneriana",
        synonyms: ["Garden Tulip"],
        category: "Flowering Plant",
        description: "A popular ornamental bulbous plant known for its colourful cup-shaped flowers.",
        image: "",
        file: "Plants/tulip.html",
        featured: false
    },

    // 15. Lily
    {
        id: 15,
        name: "Lily",
        scientificName: "Lilium candidum",
        synonyms: ["White Lily", "Madonna Lily", "True Lily"],
        category: "Flowering Plant",
        description: "An elegant flowering plant with large, often fragrant flowers.",
        image: "",
        file: "Plants/lily.html",
        featured: false
    },

    // 16. Orchid
    {
        id: 16,
        name: "Orchid",
        scientificName: "Phalaenopsis amabilis",
        synonyms: ["Moth Orchid", "Moon Orchid"],
        category: "Flowering Plant",
        description: "A diverse group of flowering plants famous for their unusual and beautiful blooms.",
        image: "",
        file: "Plants/orchid.html",
        featured: false
    },

    // 17. Lavender
    {
        id: 17,
        name: "Lavender",
        scientificName: "Lavandula angustifolia",
        synonyms: ["English Lavender", "Common Lavender"],
        category: "Herb",
        description: "An aromatic shrub cultivated for its fragrant flowers and essential oils.",
        image: "",
        file: "Plants/lavender.html",
        featured: false
    },

    // 18. Geranium
    {
        id: 18,
        name: "Geranium",
        scientificName: "Pelargonium zonale",
        synonyms: ["Zonal Geranium", "Garden Geranium"],
        category: "Flowering Plant",
        description: "A popular ornamental plant with rounded leaves and clusters of colourful flowers.",
        image: "",
        file: "Plants/geranium.html",
        featured: false
    },

    // 19. Petunia
    {
        id: 19,
        name: "Petunia",
        scientificName: "Petunia × atkinsiana",
        synonyms: ["Garden Petunia"],
        category: "Flowering Plant",
        description: "A colourful annual or short-lived perennial commonly grown in gardens and containers.",
        image: "",
        file: "Plants/petunia.html",
        featured: false
    },

    // 20. Zinnia
    {
        id: 20,
        name: "Zinnia",
        scientificName: "Zinnia elegans",
        synonyms: ["Common Zinnia", "Youth-and-Age"],
        category: "Flowering Plant",
        description: "A sun-loving flowering plant producing bright, long-lasting blooms.",
        image: "",
        file: "Plants/zinnia.html",
        featured: false
    },

    // 21. Cosmos
    {
        id: 21,
        name: "Cosmos",
        scientificName: "Cosmos bipinnatus",
        synonyms: ["Garden Cosmos", "Mexican Aster"],
        category: "Flowering Plant",
        description: "An annual flowering plant with delicate foliage and daisy-like flowers.",
        image: "",
        file: "Plants/cosmos.html",
        featured: false
    },

    // 22. Poppy
    {
        id: 22,
        name: "Poppy",
        scientificName: "Papaver rhoeas",
        synonyms: ["Corn Poppy", "Common Poppy"],
        category: "Flowering Plant",
        description: "A flowering herb recognised for its delicate petals and distinctive seed capsules.",
        image: "",
        file: "Plants/poppy.html",
        featured: false
    },

    // 23. Pansy
    {
        id: 23,
        name: "Pansy",
        scientificName: "Viola × wittrockiana",
        synonyms: ["Garden Pansy", "Heartsease"],
        category: "Flowering Plant",
        description: "A compact ornamental plant with colourful flowers and characteristic dark markings.",
        image: "",
        file: "Plants/pansy.html",
        featured: false
    },

    // 24. Snapdragon
    {
        id: 24,
        name: "Snapdragon",
        scientificName: "Antirrhinum majus",
        synonyms: ["Dragon Flower", "Common Snapdragon"],
        category: "Flowering Plant",
        description: "An ornamental flowering plant with tall spikes of colourful, distinctive flowers.",
        image: "",
        file: "Plants/snapdragon.html",
        featured: false
    },

    // 25. Morning Glory
    {
        id: 25,
        name: "Morning Glory",
        scientificName: "Ipomoea purpurea",
        synonyms: ["Common Morning Glory", "Purple Morning Glory"],
        category: "Flowering Climber",
        description: "A fast-growing climbing plant known for its trumpet-shaped morning flowers.",
        image: "",
        file: "Plants/morning-glory.html",
        featured: false
    },

    // 26. Passion Flower
    {
        id: 26,
        name: "Passion Flower",
        scientificName: "Passiflora incarnata",
        synonyms: ["Maypop", "Purple Passionflower"],
        category: "Flowering Climber",
        description: "A climbing vine with intricate flowers and, in some species, edible fruits.",
        image: "",
        file: "Plants/passion-flower.html",
        featured: false
    },

    // 27. Plumeria
    {
        id: 27,
        name: "Plumeria",
        scientificName: "Plumeria rubra",
        synonyms: ["Frangipani", "Temple Tree", "Kath Golap"],
        category: "Flowering Tree",
        description: "A tropical flowering tree famous for its fragrant, waxy flowers.",
        image: "",
        file: "Plants/plumeria.html",
        featured: false
    },

    // 28. Oleander
    {
        id: 28,
        name: "Oleander",
        scientificName: "Nerium oleander",
        synonyms: ["Rose Bay", "Kaner"],
        category: "Flowering Shrub",
        description: "An evergreen ornamental shrub with clusters of flowers; all parts are highly toxic.",
        image: "",
        file: "Plants/oleander.html",
        featured: false
    },

    // 29. Gardenia
    {
        id: 29,
        name: "Gardenia",
        scientificName: "Gardenia jasminoides",
        synonyms: ["Cape Jasmine", "Gandharaj"],
        category: "Flowering Shrub",
        description: "An evergreen shrub valued for its glossy leaves and intensely fragrant white flowers.",
        image: "",
        file: "Plants/gardenia.html",
        featured: false
    },

    // 30. Magnolia
    {
        id: 30,
        name: "Magnolia",
        scientificName: "Magnolia grandiflora",
        synonyms: ["Southern Magnolia", "Bull Bay"],
        category: "Flowering Tree",
        description: "A tree with large, fragrant flowers and glossy evergreen foliage.",
        image: "",
        file: "Plants/magnolia.html",
        featured: false
    },

    // 31. Camellia
    {
        id: 31,
        name: "Camellia",
        scientificName: "Camellia japonica",
        synonyms: ["Japanese Camellia", "Tsubaki"],
        category: "Flowering Shrub",
        description: "An evergreen shrub producing large, elegant flowers in several colours.",
        image: "",
        file: "Plants/camellia.html",
        featured: false
    },

    // 32. Azalea
    {
        id: 32,
        name: "Azalea",
        scientificName: "Rhododendron simsii",
        synonyms: ["Indian Azalea", "Flame Azalea"],
        category: "Flowering Shrub",
        description: "A flowering shrub with abundant colourful blooms, commonly grown as an ornamental plant.",
        image: "",
        file: "Plants/azalea.html",
        featured: false
    },

    // 33. Rhododendron
    {
        id: 33,
        name: "Rhododendron",
        scientificName: "Rhododendron arboreum",
        synonyms: ["Tree Rhododendron", "Burans"],
        category: "Flowering Shrub",
        description: "A flowering shrub or small tree producing dense clusters of colourful flowers.",
        image: "",
        file: "Plants/rhododendron.html",
        featured: false
    },

    // 34. Hydrangea
    {
        id: 34,
        name: "Hydrangea",
        scientificName: "Hydrangea macrophylla",
        synonyms: ["Bigleaf Hydrangea", "French Hydrangea"],
        category: "Flowering Shrub",
        description: "An ornamental shrub with large flower clusters whose colour can vary with soil conditions.",
        image: "",
        file: "Plants/hydrangea.html",
        featured: false
    },

    // 35. Butterfly Pea
    {
        id: 35,
        name: "Butterfly Pea",
        scientificName: "Clitoria ternatea",
        synonyms: ["Blue Pea", "Aparajita", "Shankhpushpi"],
        category: "Flowering Climber",
        description: "A tropical climbing legume with vivid blue flowers used traditionally as a natural colouring agent.",
        image: "",
        file: "Plants/butterfly-pea.html",
        featured: false
    },

    // 36. Madhabilata
    {
        id: 36,
        name: "Madhabilata",
        scientificName: "Hiptage benghalensis",
        synonyms: ["Helicopter Flower", "Bengal Clock Vine"],
        category: "Flowering Climber",
        description: "A tropical woody climber known for fragrant flowers and distinctive winged fruits.",
        image: "",
        file: "Plants/madhabilata.html",
        featured: false
    },

    // 37. Night-blooming Jasmine
    {
        id: 37,
        name: "Night-blooming Jasmine",
        scientificName: "Cestrum nocturnum",
        synonyms: ["Night Jasmine", "Queen of the Night", "Hasnahena"],
        category: "Flowering Shrub",
        description: "A tropical shrub famous for its powerful fragrance released mainly at night.",
        image: "",
        file: "Plants/night-blooming-jasmine.html",
        featured: false
    },

    // 38. Tuberose
    {
        id: 38,
        name: "Tuberose",
        scientificName: "Agave amica",
        synonyms: ["Polianthes tuberosa", "Rajnigandha"],
        category: "Flowering Plant",
        description: "A bulbous perennial cultivated for its tall spikes of intensely fragrant white flowers.",
        image: "",
        file: "Plants/tuberose.html",
        featured: false
    },

    // 39. Rangoon Creeper
    {
        id: 39,
        name: "Rangoon Creeper",
        scientificName: "Combretum indicum",
        synonyms: ["Chinese Honeysuckle", "Madhumalati"],
        category: "Flowering Climber",
        description: "A vigorous tropical climber whose fragrant flowers change colour as they mature.",
        image: "",
        file: "Plants/rangoon-creeper.html",
        featured: false
    },

    // 40. Allamanda
    {
        id: 40,
        name: "Allamanda",
        scientificName: "Allamanda cathartica",
        synonyms: ["Golden Trumpet", "Yellow Allamanda"],
        category: "Flowering Climber",
        description: "A tropical ornamental climber with large, bright yellow trumpet-shaped flowers.",
        image: "",
        file: "Plants/allamanda.html",
        featured: false
    },

    // 41. Crown of Thorns
    {
        id: 41,
        name: "Crown of Thorns",
        scientificName: "Euphorbia milii",
        synonyms: ["Christ Plant", "Christ Thorn"],
        category: "Succulent Shrub",
        description: "A thorny succulent shrub with small colourful bracts surrounding its flowers.",
        image: "",
        file: "Plants/crown-of-thorns.html",
        featured: false
    },

    // 42. Desert Rose
    {
        id: 42,
        name: "Desert Rose",
        scientificName: "Adenium obesum",
        synonyms: ["Adenium", "Sabi Star"],
        category: "Succulent Shrub",
        description: "A drought-tolerant succulent shrub with a swollen stem and attractive flowers.",
        image: "",
        file: "Plants/desert-rose.html",
        featured: false
    },

    // 43. Kalanchoe
    {
        id: 43,
        name: "Kalanchoe",
        scientificName: "Kalanchoe blossfeldiana",
        synonyms: ["Flaming Katy", "Christmas Kalanchoe"],
        category: "Succulent Plant",
        description: "A compact succulent known for its clusters of long-lasting colourful flowers.",
        image: "",
        file: "Plants/kalanchoe.html",
        featured: false
    },

    // 44. Begonia
    {
        id: 44,
        name: "Begonia",
        scientificName: "Begonia semperflorens",
        synonyms: ["Wax Begonia", "Fibrous Begonia"],
        category: "Flowering Plant",
        description: "A diverse ornamental plant grown for its attractive foliage and colourful flowers.",
        image: "",
        file: "Plants/begonia.html",
        featured: false
    },

    // 45. Impatiens
    {
        id: 45,
        name: "Impatiens",
        scientificName: "Impatiens walleriana",
        synonyms: ["Busy Lizzie", "Sultana"],
        category: "Flowering Plant",
        description: "A shade-tolerant flowering plant producing abundant blooms in many colours.",
        image: "",
        file: "Plants/impatiens.html",
        featured: false
    },

    // 46. Torenia
    {
        id: 46,
        name: "Torenia",
        scientificName: "Torenia fournieri",
        synonyms: ["Wishbone Flower", "Bluewings"],
        category: "Flowering Plant",
        description: "A compact flowering plant suitable for shaded gardens and containers.",
        image: "",
        file: "Plants/torenia.html",
        featured: false
    },

    // 47. Portulaca
    {
        id: 47,
        name: "Portulaca",
        scientificName: "Portulaca grandiflora",
        synonyms: ["Moss Rose", "Sun Rose", "Time Flower"],
        category: "Succulent Plant",
        description: "A sun-loving succulent with colourful flowers and excellent drought tolerance.",
        image: "",
        file: "Plants/portulaca.html",
        featured: false
    },

    // 48. Daffodil
    {
        id: 48,
        name: "Daffodil",
        scientificName: "Narcissus pseudonarcissus",
        synonyms: ["Wild Daffodil", "Lent Lily"],
        category: "Flowering Plant",
        description: "A spring-flowering bulbous plant with a distinctive trumpet-shaped central corona.",
        image: "",
        file: "Plants/daffodil.html",
        featured: false
    },

    // 49. Freesia
    {
        id: 49,
        name: "Freesia",
        scientificName: "Freesia refracta",
        synonyms: ["Common Freesia"],
        category: "Flowering Plant",
        description: "A bulbous flowering plant appreciated for its colourful and fragrant blooms.",
        image: "",
        file: "Plants/freesia.html",
        featured: false
    },

    // 50. Gladiolus
    {
        id: 50,
        name: "Gladiolus",
        scientificName: "Gladiolus dalenii",
        synonyms: ["Sword Lily", "Gladiola"],
        category: "Flowering Plant",
        description: "A corm-producing plant with tall flower spikes and striking blossoms.",
        image: "",
        file: "Plants/gladiolus.html",
        featured: false
    },

    // 51. Iris
    {
        id: 51,
        name: "Iris",
        scientificName: "Iris germanica",
        synonyms: ["Bearded Iris", "German Iris"],
        category: "Flowering Plant",
        description: "An ornamental perennial recognised by its distinctive three-part flowers.",
        image: "",
        file: "Plants/iris.html",
        featured: false
    },

    // 52. Hellebore
    {
        id: 52,
        name: "Hellebore",
        scientificName: "Helleborus niger",
        synonyms: ["Christmas Rose", "Black Hellebore"],
        category: "Flowering Plant",
        description: "A shade-tolerant perennial with distinctive flowers that bloom in cooler seasons.",
        image: "",
        file: "Plants/hellebore.html",
        featured: false
    },

    // 53. Calendula
    {
        id: 53,
        name: "Calendula",
        scientificName: "Calendula officinalis",
        synonyms: ["Pot Marigold", "Common Marigold"],
        category: "Flowering Plant",
        description: "An annual herb with bright orange or yellow flowers, grown ornamentally and traditionally used in herbal preparations.",
        image: "",
        file: "Plants/calendula.html",
        featured: false
    },

    // 54. Dianthus
    {
        id: 54,
        name: "Dianthus",
        scientificName: "Dianthus caryophyllus",
        synonyms: ["Carnation", "Clove Pink"],
        category: "Flowering Plant",
        description: "A popular flowering plant with fragrant, often fringed petals.",
        image: "",
        file: "Plants/dianthus.html",
        featured: false
    },

    // 55. Sweet Pea
    {
        id: 55,
        name: "Sweet Pea",
        scientificName: "Lathyrus odoratus",
        synonyms: ["Sweetpea", "Garden Sweet Pea"],
        category: "Flowering Climber",
        description: "An annual climbing plant cultivated for its delicate and fragrant flowers.",
        image: "",
        file: "Plants/sweet-pea.html",
        featured: false
    },

    // 56. Verbena
    {
        id: 56,
        name: "Verbena",
        scientificName: "Verbena × hybrida",
        synonyms: ["Garden Verbena", "Hybrid Verbena"],
        category: "Flowering Plant",
        description: "A flowering ornamental plant producing clusters of small colourful blooms.",
        image: "",
        file: "Plants/verbena.html",
        featured: false
    },

    // 57. Salvia
    {
        id: 57,
        name: "Salvia",
        scientificName: "Salvia splendens",
        synonyms: ["Scarlet Sage", "Tropical Sage"],
        category: "Flowering Plant",
        description: "An ornamental sage with upright spikes of bright flowers.",
        image: "",
        file: "Plants/salvia.html",
        featured: false
    },

    // 58. Aster
    {
        id: 58,
        name: "Aster",
        scientificName: "Symphyotrichum novi-belgii",
        synonyms: ["New York Aster", "Michaelmas Daisy"],
        category: "Flowering Plant",
        description: "A daisy-like flowering perennial that produces abundant blooms.",
        image: "",
        file: "Plants/aster.html",
        featured: false
    },

    // 59. Gaillardia
    {
        id: 59,
        name: "Gaillardia",
        scientificName: "Gaillardia pulchella",
        synonyms: ["Firewheel", "Indian Blanket"],
        category: "Flowering Plant",
        description: "A drought-tolerant flowering plant with striking red and yellow daisy-like blooms.",
        image: "",
        file: "Plants/gaillardia.html",
        featured: false
    },

    // 60. Celosia
    {
        id: 60,
        name: "Celosia",
        scientificName: "Celosia argentea",
        synonyms: ["Cockscomb", "Plumed Celosia"],
        category: "Flowering Plant",
        description: "An ornamental annual known for its unusual plume-shaped or crested flower heads.",
        image: "",
        file: "Plants/celosia.html",
        featured: false
    },

    // 61. Amaranth
    {
        id: 61,
        name: "Amaranth",
        scientificName: "Amaranthus tricolor",
        synonyms: ["Joseph's Coat", "Red Amaranth", "Lal Shak"],
        category: "Vegetable Plant",
        description: "A leafy plant cultivated for its edible leaves and colourful foliage.",
        image: "",
        file: "Plants/amaranth.html",
        featured: false
    },

    // 62. Canna Lily
    {
        id: 62,
        name: "Canna Lily",
        scientificName: "Canna indica",
        synonyms: ["Indian Shot", "Canna"],
        category: "Flowering Plant",
        description: "A tropical perennial with large leaves and vivid flowers.",
        image: "",
        file: "Plants/canna-lily.html",
        featured: false
    },

    // 63. Bird of Paradise
    {
        id: 63,
        name: "Bird of Paradise",
        scientificName: "Strelitzia reginae",
        synonyms: ["Crane Flower", "Bird's Tongue Flower"],
        category: "Flowering Plant",
        description: "An exotic ornamental plant with flowers resembling the head of a tropical bird.",
        image: "",
        file: "Plants/bird-of-paradise.html",
        featured: false
    },

    // 64. Anthurium
    {
        id: 64,
        name: "Anthurium",
        scientificName: "Anthurium andraeanum",
        synonyms: ["Flamingo Flower", "Laceleaf"],
        category: "Flowering Plant",
        description: "A tropical plant with glossy leaves and colourful, heart-shaped flower spathes.",
        image: "",
        file: "Plants/anthurium.html",
        featured: false
    },

    // 65. Peace Lily
    {
        id: 65,
        name: "Peace Lily",
        scientificName: "Spathiphyllum wallisii",
        synonyms: ["White Sails", "Spathe Flower"],
        category: "Indoor Plant",
        description: "A popular indoor plant with dark green foliage and elegant white flower spathes.",
        image: "",
        file: "Plants/peace-lily.html",
        featured: false
    },

    // 66. Snake Plant
    {
        id: 66,
        name: "Snake Plant",
        scientificName: "Dracaena trifasciata",
        synonyms: ["Sansevieria", "Mother-in-Law's Tongue"],
        category: "Indoor Plant",
        description: "A hardy foliage plant with upright, sword-shaped leaves and high drought tolerance.",
        image: "",
        file: "Plants/snake-plant.html",
        featured: false
    },

    // 67. ZZ Plant
    {
        id: 67,
        name: "ZZ Plant",
        scientificName: "Zamioculcas zamiifolia",
        synonyms: ["Zanzibar Gem", "Zuzu Plant"],
        category: "Indoor Plant",
        description: "A drought-tolerant tropical foliage plant with glossy, dark green leaves.",
        image: "",
        file: "Plants/zz-plant.html",
        featured: false
    },

    // 68. Money Plant
    {
        id: 68,
        name: "Money Plant",
        scientificName: "Epipremnum aureum",
        synonyms: ["Golden Pothos", "Devil's Ivy", "Pothos"],
        category: "Indoor Plant",
        description: "A popular trailing or climbing houseplant with attractive green and yellow leaves.",
        image: "",
        file: "Plants/money-plant.html",
        featured: false
    },

    // 69. Spider Plant
    {
        id: 69,
        name: "Spider Plant",
        scientificName: "Chlorophytum comosum",
        synonyms: ["Airplane Plant", "Ribbon Plant"],
        category: "Indoor Plant",
        description: "A resilient houseplant with arching leaves and small plantlets that develop on runners.",
        image: "",
        file: "Plants/spider-plant.html",
        featured: false
    },

    // 70. Areca Palm
    {
        id: 70,
        name: "Areca Palm",
        scientificName: "Dypsis lutescens",
        synonyms: ["Butterfly Palm", "Golden Cane Palm"],
        category: "Palm",
        description: "A tropical palm with graceful feather-like fronds, widely grown as an ornamental plant.",
        image: "",
        file: "Plants/areca-palm.html",
        featured: false
    },

    // 71. Rubber Plant
    {
        id: 71,
        name: "Rubber Plant",
        scientificName: "Ficus elastica",
        synonyms: ["Rubber Fig", "Indian Rubber Tree"],
        category: "Indoor Plant",
        description: "An evergreen tree commonly grown indoors for its large, glossy leaves.",
        image: "",
        file: "Plants/rubber-plant.html",
        featured: false
    },

    // 72. Fiddle-leaf Fig
    {
        id: 72,
        name: "Fiddle-leaf Fig",
        scientificName: "Ficus lyrata",
        synonyms: ["Banjo Fig", "Fiddle Leaf"],
        category: "Indoor Plant",
        description: "A tropical evergreen tree with large, violin-shaped leaves.",
        image: "",
        file: "Plants/fiddle-leaf-fig.html",
        featured: false
    },

    // 73. Monstera
    {
        id: 73,
        name: "Monstera",
        scientificName: "Monstera deliciosa",
        synonyms: ["Swiss Cheese Plant", "Split-leaf Philodendron"],
        category: "Indoor Plant",
        description: "A tropical climbing plant known for its large leaves with natural splits and holes.",
        image: "",
        file: "Plants/monstera.html",
        featured: false
    },

    // 74. Aloe Vera
    {
        id: 74,
        name: "Aloe Vera",
        scientificName: "Aloe vera",
        synonyms: ["Aloe", "Medicinal Aloe", "Ghritakumari"],
        category: "Medicinal Plant",
        description: "A succulent plant whose leaf gel is widely used in cosmetics and traditional preparations.",
        image: "",
        file: "Plants/aloe-vera.html",
        featured: false
    },

    // 75. Jade Plant
    {
        id: 75,
        name: "Jade Plant",
        scientificName: "Crassula ovata",
        synonyms: ["Money Tree", "Lucky Plant"],
        category: "Succulent Plant",
        description: "A succulent shrub with thick branches and fleshy oval leaves.",
        image: "",
        file: "Plants/jade-plant.html",
        featured: false
    },

    // 76. Echeveria
    {
        id: 76,
        name: "Echeveria",
        scientificName: "Echeveria elegans",
        synonyms: ["Mexican Snowball", "White Mexican Rose"],
        category: "Succulent Plant",
        description: "A rosette-forming succulent widely cultivated for its attractive geometric appearance.",
        image: "",
        file: "Plants/echeveria.html",
        featured: false
    },

    // 77. Cactus
    {
        id: 77,
        name: "Cactus",
        scientificName: "Echinopsis oxygona",
        synonyms: ["Easter Lily Cactus", "Hedgehog Cactus"],
        category: "Succulent Plant",
        description: "A spiny succulent adapted to dry environments, with specialised water-storing stems.",
        image: "",
        file: "Plants/cactus.html",
        featured: false
    },

    // 78. Bamboo
    {
        id: 78,
        name: "Bamboo",
        scientificName: "Bambusa vulgaris",
        synonyms: ["Common Bamboo", "Golden Bamboo"],
        category: "Grass",
        description: "A fast-growing woody grass used for construction, crafts, food and landscaping.",
        image: "",
        file: "Plants/bamboo.html",
        featured: false
    },

    // 79. Neem
    {
        id: 79,
        name: "Neem",
        scientificName: "Azadirachta indica",
        synonyms: ["Indian Lilac", "Margosa"],
        category: "Medicinal Tree",
        description: "A tropical evergreen tree valued for its traditional medicinal and agricultural uses.",
        image: "",
        file: "Plants/neem.html",
        featured: false
    },

    // 80. Banyan
    {
        id: 80,
        name: "Banyan",
        scientificName: "Ficus benghalensis",
        synonyms: ["Banyan Tree", "Indian Banyan"],
        category: "Tree",
        description: "A massive tropical tree recognised by its spreading crown and aerial prop roots.",
        image: "",
        file: "Plants/banyan.html",
        featured: false
    },

    // 81. Peepal
    {
        id: 81,
        name: "Peepal",
        scientificName: "Ficus religiosa",
        synonyms: ["Sacred Fig", "Bodhi Tree", "Ashvattha"],
        category: "Tree",
        description: "A large deciduous tree with distinctive heart-shaped leaves and cultural significance.",
        image: "",
        file: "Plants/peepal.html",
        featured: false
    },

    // 82. Jackfruit
    {
        id: 82,
        name: "Jackfruit",
        scientificName: "Artocarpus heterophyllus",
        synonyms: ["Kathal", "Kanthal"],
        category: "Fruit Tree",
        description: "A tropical evergreen tree producing the world's largest tree-borne fruit.",
        image: "",
        file: "Plants/jackfruit.html",
        featured: false
    },

    // 83. Guava
    {
        id: 83,
        name: "Guava",
        scientificName: "Psidium guajava",
        synonyms: ["Common Guava", "Peyara"],
        category: "Fruit Tree",
        description: "A tropical fruit tree producing aromatic fruits rich in vitamin C.",
        image: "",
        file: "Plants/guava.html",
        featured: false
    },

    // 84. Litchi
    {
        id: 84,
        name: "Litchi",
        scientificName: "Litchi chinensis",
        synonyms: ["Lychee", "Lichi"],
        category: "Fruit Tree",
        description: "A subtropical evergreen tree cultivated for its sweet, juicy fruits.",
        image: "",
        file: "Plants/litchi.html",
        featured: false
    },

    // 85. Papaya
    {
        id: 85,
        name: "Papaya",
        scientificName: "Carica papaya",
        synonyms: ["Papaw", "Pawpaw"],
        category: "Fruit Plant",
        description: "A fast-growing tropical plant producing large edible fruits with orange flesh.",
        image: "",
        file: "Plants/papaya.html",
        featured: false
    },

    // 86. Banana
    {
        id: 86,
        name: "Banana",
        scientificName: "Musa acuminata",
        synonyms: ["Dessert Banana", "Kola"],
        category: "Fruit Plant",
        description: "A large herbaceous plant cultivated worldwide for its nutritious fruits.",
        image: "",
        file: "Plants/banana.html",
        featured: false
    },

    // 87. Lemon
    {
        id: 87,
        name: "Lemon",
        scientificName: "Citrus limon",
        synonyms: ["Common Lemon", "Kagzi Lebu"],
        category: "Fruit Tree",
        description: "A small evergreen citrus tree producing acidic, aromatic fruits.",
        image: "",
        file: "Plants/lemon.html",
        featured: false
    },

    // 88. Coconut
    {
        id: 88,
        name: "Coconut",
        scientificName: "Cocos nucifera",
        synonyms: ["Coconut Palm", "Narkel"],
        category: "Palm",
        description: "A tropical palm producing versatile fruits used for food, oil and fibre.",
        image: "",
        file: "Plants/coconut.html",
        featured: false
    },

    // 89. Pomegranate
    {
        id: 89,
        name: "Pomegranate",
        scientificName: "Punica granatum",
        synonyms: ["Anar", "Dalim"],
        category: "Fruit Shrub",
        description: "A small tree or shrub producing round fruits filled with juicy edible seeds.",
        image: "",
        file: "Plants/pomegranate.html",
        featured: false
    },

    // 90. Jamun
    {
        id: 90,
        name: "Jamun",
        scientificName: "Syzygium cumini",
        synonyms: ["Java Plum", "Black Plum", "Indian Blackberry"],
        category: "Fruit Tree",
        description: "A tropical evergreen tree producing dark purple edible fruits.",
        image: "",
        file: "Plants/jamun.html",
        featured: false
    },

    // 91. Jujube
    {
        id: 91,
        name: "Jujube",
        scientificName: "Ziziphus mauritiana",
        synonyms: ["Indian Jujube", "Ber", "Boroi"],
        category: "Fruit Tree",
        description: "A hardy tropical tree producing sweet or sour edible fruits.",
        image: "",
        file: "Plants/jujube.html",
        featured: false
    },

    // 92. Indian Gooseberry
    {
        id: 92,
        name: "Indian Gooseberry",
        scientificName: "Phyllanthus emblica",
        synonyms: ["Amla", "Amalaki"],
        category: "Medicinal Tree",
        description: "A small deciduous tree producing sour fruits traditionally used in food and herbal preparations.",
        image: "",
        file: "Plants/indian-gooseberry.html",
        featured: false
    },

    // 93. Tamarind
    {
        id: 93,
        name: "Tamarind",
        scientificName: "Tamarindus indica",
        synonyms: ["Imli", "Tetul"],
        category: "Fruit Tree",
        description: "A long-lived tropical tree producing brown pods with tangy edible pulp.",
        image: "",
        file: "Plants/tamarind.html",
        featured: false
    },

    // 94. Drumstick Tree
    {
        id: 94,
        name: "Drumstick Tree",
        scientificName: "Moringa oleifera",
        synonyms: ["Moringa", "Sajina", "Horseradish Tree"],
        category: "Medicinal Tree",
        description: "A fast-growing tree whose leaves, flowers and pods are widely used as food.",
        image: "",
        file: "Plants/drumstick-tree.html",
        featured: false
    },

    // 95. Curry Leaf
    {
        id: 95,
        name: "Curry Leaf",
        scientificName: "Bergera koenigii",
        synonyms: ["Murraya koenigii", "Curry Tree", "Sweet Neem"],
        category: "Herb",
        description: "A small aromatic tree whose leaves are widely used as a culinary seasoning.",
        image: "",
        file: "Plants/curry-leaf.html",
        featured: false
    },

    // 96. Holy Basil
    {
        id: 96,
        name: "Holy Basil",
        scientificName: "Ocimum tenuiflorum",
        synonyms: ["Tulsi", "Sacred Basil"],
        category: "Medicinal Herb",
        description: "An aromatic herb with a long history of traditional medicinal and cultural use.",
        image: "",
        file: "Plants/holy-basil.html",
        featured: false
    },

    // 97. Mint
    {
        id: 97,
        name: "Mint",
        scientificName: "Mentha spicata",
        synonyms: ["Spearmint", "Pudina"],
        category: "Herb",
        description: "An aromatic herb cultivated for its fragrant leaves and culinary uses.",
        image: "",
        file: "Plants/mint.html",
        featured: false
    },

    // 98. Coriander
    {
        id: 98,
        name: "Coriander",
        scientificName: "Coriandrum sativum",
        synonyms: ["Cilantro", "Dhania", "Dhonia"],
        category: "Herb",
        description: "An annual herb grown for its aromatic leaves and seeds, both widely used in cooking.",
        image: "",
        file: "Plants/coriander.html",
        featured: false
    },

    // 99. Rosemary
    {
        id: 99,
        name: "Rosemary",
        scientificName: "Salvia rosmarinus",
        synonyms: ["Rosmarinus officinalis", "Garden Rosemary"],
        category: "Herb",
        description: "An evergreen aromatic shrub used as a culinary herb and ornamental plant.",
        image: "",
        file: "Plants/rosemary.html",
        featured: false
    },

    // 100. Lemongrass
    {
        id: 100,
        name: "Lemongrass",
        scientificName: "Cymbopogon citratus",
        synonyms: ["West Indian Lemongrass", "Citronella Grass"],
        category: "Herb",
        description: "A tropical aromatic grass cultivated for its lemon-scented leaves and culinary uses.",
        image: "",
        file: "Plants/lemongrass.html",
        featured: false
    },
        // 101. Orange
    {
        id: 101,
        name: "Orange",
        scientificName: "Citrus × sinensis",
        synonyms: ["Sweet Orange", "Kamala", "Orange Tree"],
        category: "Fruit Tree",
        description: "An evergreen citrus tree cultivated for its juicy, sweet and vitamin-rich fruits.",
        image: "",
        file: "Plants/orange.html",
        featured: false
    },

    // 102. Pineapple
    {
        id: 102,
        name: "Pineapple",
        scientificName: "Ananas comosus",
        synonyms: ["Ananas", "Pineapple Plant"],
        category: "Fruit Plant",
        description: "A tropical herbaceous plant producing a distinctive sweet and tangy compound fruit.",
        image: "",
        file: "Plants/pineapple.html",
        featured: false
    },

    // 103. Watermelon
    {
        id: 103,
        name: "Watermelon",
        scientificName: "Citrullus lanatus",
        synonyms: ["Tarbooz", "Tormuj", "Watermelon Vine"],
        category: "Fruit Plant",
        description: "A creeping annual vine cultivated for its large, juicy and refreshing fruits.",
        image: "",
        file: "Plants/watermelon.html",
        featured: false
    },

    // 104. Grape
    {
        id: 104,
        name: "Grape",
        scientificName: "Vitis vinifera",
        synonyms: ["Grapevine", "Common Grape", "Angur"],
        category: "Fruit Climber",
        description: "A woody climbing vine cultivated for its clusters of sweet and juicy fruits.",
        image: "",
        file: "Plants/grape.html",
        featured: false
    },

    // 105. Dragon Fruit
    {
        id: 105,
        name: "Dragon Fruit",
        scientificName: "Selenicereus undatus",
        synonyms: ["Pitaya", "Pitahaya", "Strawberry Pear"],
        category: "Fruit Cactus",
        description: "A climbing cactus producing colourful fruits with sweet flesh and small edible seeds.",
        image: "",
        file: "Plants/dragon-fruit.html",
        featured: false
    },

    // 106. Avocado
    {
        id: 106,
        name: "Avocado",
        scientificName: "Persea americana",
        synonyms: ["Alligator Pear", "Avocado Tree"],
        category: "Fruit Tree",
        description: "An evergreen tropical tree producing creamy fruits rich in healthy fats.",
        image: "",
        file: "Plants/avocado.html",
        featured: false
    },

    // 107. Date Palm
    {
        id: 107,
        name: "Date Palm",
        scientificName: "Phoenix dactylifera",
        synonyms: ["Date Tree", "Khejur", "Khejur Gach"],
        category: "Fruit Palm",
        description: "A palm cultivated for its sweet edible dates, especially in arid and subtropical regions.",
        image: "",
        file: "Plants/date-palm.html",
        featured: false
    }
    

];



/* ============================================================
   02. APPLICATION UTILITIES
============================================================ */

const Plantipedia = {

    normalize(value) {

        return String(value ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, " ");

    },


    getPlant(id) {

        return PlantDatabase.find(
            plant => plant.id === id
        );

    },


    getAllPlants() {

        return [...PlantDatabase];

    },


    getCategories() {

        return [
            ...new Set(
                PlantDatabase.map(
                    plant => plant.category
                )
            )
        ];

    },


    getPlantURL(plant) {

        return new URL(
            plant.file,
            document.baseURI
        ).href;

    },


    navigate(plant) {

        if (!plant) return;

        window.location.href =
            this.getPlantURL(plant);

    }

};



/* ============================================================
   03. SEARCH ENGINE
============================================================ */

const PlantSearch = {

    elements: {},

    matches: [],

    activeIndex: -1,

    initialized: false,


    init() {

        if (this.initialized) return;

        this.elements = {

            form: document.getElementById("search-form"),

            input: document.getElementById("search-input"),

            results: document.getElementById("search-results"),

            message: document.getElementById("search-message")

        };


        const {
            form,
            input,
            results
        } = this.elements;


        if (!form || !input || !results) {

            return;

        }


        form.addEventListener(
            "submit",
            event => this.handleSubmit(event)
        );


        input.addEventListener(
            "input",
            () => this.handleInput()
        );


        input.addEventListener(
            "keydown",
            event => this.handleKeyboard(event)
        );


        document.addEventListener(
            "click",
            event => this.handleOutsideClick(event)
        );


        this.initialized = true;

    },


    /* -----------------------------------------
       SEARCH MATCHING
    ----------------------------------------- */


    search(query) {

        const term = Plantipedia.normalize(query);

        if (!term) return [];


        return PlantDatabase

            .map(plant => {

                const searchable = [

                    plant.name,

                    plant.scientificName,

                    plant.category,

                    ...plant.synonyms

                ];


                let score = 0;


                searchable.forEach(value => {

                    const normalized =
                        Plantipedia.normalize(value);


                    if (normalized === term) {

                        score = Math.max(score, 100);

                    }

                    else if (
                        normalized.startsWith(term)
                    ) {

                        score = Math.max(score, 75);

                    }

                    else if (
                        normalized.includes(term)
                    ) {

                        score = Math.max(score, 50);

                    }

                    else {

                        /*
                         Allow matching individual words.
                        */

                        const words = normalized.split(" ");

                        if (
                            words.some(word =>
                                word.startsWith(term)
                            )
                        ) {

                            score = Math.max(score, 30);

                        }

                    }

                });


                return {

                    ...plant,

                    score

                };

            })

            .filter(plant => plant.score > 0)

            .sort((a, b) => {

                return b.score - a.score ||
                    a.name.localeCompare(b.name);

            });

    },


    /* -----------------------------------------
       EXACT MATCH
    ----------------------------------------- */


    getExactMatch(query) {

        const term =
            Plantipedia.normalize(query);


        return PlantDatabase.find(plant => {

            const searchable = [

                plant.name,

                plant.scientificName,

                ...plant.synonyms

            ];


            return searchable.some(value =>

                Plantipedia.normalize(value) === term

            );

        });

    },


    /* -----------------------------------------
       INPUT HANDLING
    ----------------------------------------- */


    handleInput() {

        const query =
            this.elements.input.value.trim();


        this.clearMessage();


        if (!query) {

            this.close();

            return;

        }


        this.matches = this.search(query);

        this.activeIndex = -1;


        if (this.matches.length === 0) {

            this.close();

            this.showMessage(
                "No plants found. Try another name."
            );

            return;

        }


        this.renderSuggestions();

    },


    /* -----------------------------------------
       RENDER SUGGESTIONS
    ----------------------------------------- */


    renderSuggestions() {

        const container =
            this.elements.results;


        container.replaceChildren();


        this.matches.forEach((plant, index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "suggestion-item";

            button.setAttribute(
                "role",
                "option"
            );

            button.setAttribute(
                "aria-selected",
                "false"
            );


            const information =
                document.createElement("span");

            information.className =
                "suggestion-information";


            const name =
                document.createElement("strong");

            name.textContent =
                plant.name;


            const scientific =
                document.createElement("small");

            scientific.textContent =
                plant.scientificName;


            information.append(
                name,
                scientific
            );


            const category =
                document.createElement("span");

            category.className =
                "suggestion-category";

            category.textContent =
                plant.category;


            button.append(
                information,
                category
            );


            button.addEventListener(
                "click",
                () => Plantipedia.navigate(plant)
            );


            container.appendChild(button);

        });


        this.open();

    },


    /* -----------------------------------------
       OPEN AND CLOSE
    ----------------------------------------- */


    open() {

        const {
            results,
            input
        } = this.elements;


        results.classList.add("show");

        input.setAttribute(
            "aria-expanded",
            "true"
        );

    },


    close() {

        const {
            results,
            input
        } = this.elements;


        results.classList.remove("show");

        input.setAttribute(
            "aria-expanded",
            "false"
        );

        this.activeIndex = -1;

    },


    /* -----------------------------------------
       KEYBOARD NAVIGATION
    ----------------------------------------- */


    handleKeyboard(event) {

        const items = Array.from(

            this.elements.results.querySelectorAll(
                ".suggestion-item"
            )

        );


        if (event.key === "ArrowDown") {

            if (!items.length) return;

            event.preventDefault();

            this.activeIndex =

                (this.activeIndex + 1) % items.length;

            this.updateActiveItem(items);

        }


        else if (event.key === "ArrowUp") {

            if (!items.length) return;

            event.preventDefault();

            this.activeIndex =

                this.activeIndex <= 0

                    ? items.length - 1

                    : this.activeIndex - 1;


            this.updateActiveItem(items);

        }


        else if (event.key === "Enter") {

            if (
                this.activeIndex >= 0 &&
                this.matches[this.activeIndex]
            ) {

                event.preventDefault();

                Plantipedia.navigate(
                    this.matches[this.activeIndex]
                );

            }

        }


        else if (event.key === "Escape") {

            this.close();

        }

    },


    updateActiveItem(items) {

        items.forEach((item, index) => {

            const active =
                index === this.activeIndex;


            item.classList.toggle(
                "active",
                active
            );


            item.setAttribute(
                "aria-selected",
                String(active)
            );

        });


        const activeItem =
            items[this.activeIndex];


        if (activeItem) {

            activeItem.scrollIntoView({
                block: "nearest"
            });

        }

    },


    /* -----------------------------------------
       SUBMIT SEARCH
    ----------------------------------------- */


    handleSubmit(event) {

        event.preventDefault();


        const query =
            this.elements.input.value.trim();


        if (!query) {

            this.showMessage(
                "Please enter a plant name."
            );

            return;

        }


        const exact =
            this.getExactMatch(query);


        if (exact) {

            Plantipedia.navigate(exact);

            return;

        }


        const matches =
            this.search(query);


        if (matches.length === 0) {

            this.showMessage(
                "No matching plants found."
            );

            this.close();

            return;

        }


        if (matches.length === 1) {

            Plantipedia.navigate(matches[0]);

            return;

        }


        this.matches = matches;

        this.renderSuggestions();


        this.showMessage(
            `${matches.length} matching plants found. Select one below.`
        );

    },


    /* -----------------------------------------
       MESSAGES
    ----------------------------------------- */


    showMessage(message) {

        if (!this.elements.message) return;

        this.elements.message.textContent =
            message;

    },


    clearMessage() {

        if (!this.elements.message) return;

        this.elements.message.textContent = "";

    },


    /* -----------------------------------------
       OUTSIDE CLICK
    ----------------------------------------- */


    handleOutsideClick(event) {

        if (
            !event.target.closest(".search-container")
        ) {

            this.close();

        }

    }

};



/* ============================================================
   04. AUTOMATIC PLANT CARD GENERATOR
============================================================ */

const PlantCards = {

    container: null,


    init() {

        this.container =
            document.getElementById("plant-grid");


        if (!this.container) return;


        /*
         Do not regenerate cards if the existing
         HTML already contains plant cards.

         Set data-auto-render="true" on the grid
         to enable automatic generation.
        */


        if (
            this.container.dataset.autoRender === "true"
        ) {

            this.render(
                PlantDatabase.filter(
                    plant => plant.featured
                )
            );

        }

    },


    createCard(plant) {

        const article =
            document.createElement("article");

        article.className = "plant-card";


        const imageLink =
            document.createElement("a");

        imageLink.className =
            "plant-card-image";

        imageLink.href =
            Plantipedia.getPlantURL(plant);


        const image =
            document.createElement("img");

        image.src = plant.image;

        image.alt =
            `${plant.name} (${plant.scientificName})`;

        image.loading = "lazy";


        imageLink.appendChild(image);


        const content =
            document.createElement("div");

        content.className =
            "plant-card-content";


        const category =
            document.createElement("span");

        category.className =
            "plant-type";

        category.textContent =
            plant.category;


        const heading =
            document.createElement("h3");

        heading.textContent =
            plant.name;


        const scientific =
            document.createElement("p");

        const scientificName =
            document.createElement("i");

        scientificName.textContent =
            plant.scientificName;

        scientific.appendChild(scientificName);


        const description =
            document.createElement("p");

        description.textContent =
            plant.description;


        const link =
            document.createElement("a");

        link.className =
            "plant-link";

        link.href =
            Plantipedia.getPlantURL(plant);

        link.textContent =
            "Explore plant →";


        content.append(
            category,
            heading,
            scientific,
            description,
            link
        );


        article.append(
            imageLink,
            content
        );


        return article;

    },


    render(plants) {

        if (!this.container) return;


        this.container.replaceChildren();


        plants.forEach(plant => {

            this.container.appendChild(
                this.createCard(plant)
            );

        });

    }

};



/* ============================================================
   05. CATEGORY FILTERING
============================================================ */

const PlantCategories = {

    init() {

        const categoryButtons =
            document.querySelectorAll(
                "[data-plant-category]"
            );


        categoryButtons.forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const category =
                        button.dataset.plantCategory;


                    this.filter(category);

                    this.updateActiveButton(button);

                }
            );

        });

    },


    filter(category) {

        const grid =
            document.getElementById("plant-grid");


        if (!grid) return;


        const normalizedCategory =
            Plantipedia.normalize(category);


        const filteredPlants =

            normalizedCategory === "all"

                ? PlantDatabase

                : PlantDatabase.filter(plant =>

                    Plantipedia.normalize(
                        plant.category
                    ) === normalizedCategory

                );


        PlantCards.render(filteredPlants);

    },


    updateActiveButton(activeButton) {

        document.querySelectorAll(
            "[data-plant-category]"
        ).forEach(button => {

            button.classList.toggle(
                "active",
                button === activeButton
            );

        });

    }

};



/* ============================================================
   06. RESPONSIVE MOBILE NAVIGATION
============================================================ */

const PlantNavigation = {

    init() {

        const navbar =
            document.querySelector(".navbar");


        if (!navbar) return;


        const links =
            navbar.querySelector(".nav-links");


        if (!links) return;


        /*
         Generate mobile navigation automatically.
         Desktop navigation remains unchanged.
        */


        const toggle =
            document.createElement("button");

        toggle.type = "button";

        toggle.className = "mobile-menu-toggle";

        toggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;


        const panel =
            document.createElement("div");

        panel.className =
            "mobile-menu-panel";


        const clonedLinks =
            links.cloneNode(true);


        clonedLinks.className =
            "mobile-menu-links";


        panel.appendChild(clonedLinks);


        navbar.append(
            toggle,
            panel
        );


        toggle.addEventListener(
            "click",
            () => {

                const isOpen =
                    panel.classList.toggle("open");


                toggle.classList.toggle(
                    "active",
                    isOpen
                );


                toggle.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );


                toggle.setAttribute(
                    "aria-label",
                    isOpen
                        ? "Close navigation menu"
                        : "Open navigation menu"
                );

            }
        );


        clonedLinks.querySelectorAll("a")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        panel.classList.remove("open");

                        toggle.classList.remove("active");

                        toggle.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }
                );

            });


        document.addEventListener(
            "click",
            event => {

                if (
                    !navbar.contains(event.target)
                ) {

                    panel.classList.remove("open");

                    toggle.classList.remove("active");

                    toggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    }

};



/* ============================================================
   07. SEARCH EXAMPLE BUTTONS
============================================================ */

const SearchExamples = {

    init() {

        document.querySelectorAll(
            ".search-example"
        ).forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const input =
                        document.getElementById(
                            "search-input"
                        );


                    if (!input) return;


                    input.value =
                        button.dataset.search;


                    input.dispatchEvent(
                        new Event("input", {
                            bubbles: true
                        })
                    );


                    input.focus();

                }
            );

        });

    }

};



/* ============================================================
   08. REVEAL ANIMATIONS
============================================================ */

const PlantAnimations = {

    init() {

        const elements =
            document.querySelectorAll(
                ".feature, .plant-card, .category-card, .knowledge-card"
            );


        if (
            !("IntersectionObserver" in window)
        ) {

            return;

        }


        const observer =
            new IntersectionObserver(

                (entries, observerInstance) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "is-visible"
                            );

                            observerInstance.unobserve(
                                entry.target
                            );

                        }

                    });

                },

                {
                    threshold: 0.12
                }

            );


        elements.forEach(element => {

            element.classList.add(
                "reveal-on-scroll"
            );

            observer.observe(element);

        });

    }

};



/* ============================================================
   09. APPLICATION INITIALIZATION
============================================================ */

function initializePlantipedia() {


    PlantNavigation.init();


    PlantSearch.init();


    PlantCards.init();


    PlantCategories.init();


    SearchExamples.init();


    PlantAnimations.init();


    console.log(
        "🌺 Plantipedia initialized successfully."
    );


    console.log(
        `Plant database: ${PlantDatabase.length} plants available.`
    );


    console.log(
        "Categories:",
        Plantipedia.getCategories()
    );

}



/* ============================================================
   10. START APPLICATION
============================================================ */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePlantipedia
    );

}

else {

    initializePlantipedia();

}