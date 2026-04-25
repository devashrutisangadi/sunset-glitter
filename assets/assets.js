import p_img1_1 from './p_img1_1.jpg'
import p_img1_2 from './p_img1_2.jpg'
import p_img1_3 from './p_img1_3.jpg'
import p_img1_4 from './p_img1_4.jpg'
import p_img2_1 from './p_img2_1.jpg'
import p_img2_2 from './p_img2_2.jpg'
import p_img2_3 from './p_img2_3.jpg'
import p_img2_4 from './p_img2_4.jpg'
import p_img2_5 from './p_img2_5.jpg'
import p_img3_1 from './p_img3_1.jpg'
import p_img3_2 from './p_img3_2.jpg'
import p_img3_3 from './p_img3_3.jpg'
import p_img4_1 from './p_img4_1.jpg'
import p_img4_2 from './p_img4_2.jpg'
import p_img4_3 from './p_img4_3.jpg'
import p_img4_4 from './p_img4_4.jpg'
import p_img5_1 from './p_img5_1.jpg'
import p_img5_2 from './p_img5_2.jpg'
import p_img5_3 from './p_img5_3.jpg'
import p_img6_1 from './p_img6_1.jpg'
import p_img6_2 from './p_img6_2.jpg'
import p_img6_3 from './p_img6_3.jpg'
import p_img6_4 from './p_img6_4.jpg'
import p_img7_1 from './p_img7_1.jpg'
import p_img7_2 from './p_img7_2.jpg'
import p_img7_3 from './p_img7_3.jpg'
import p_img8_1 from './p_img8_1.jpg'
import p_img8_2 from './p_img8_2.jpg'
import p_img8_3 from './p_img8_3.jpg'
import p_img8_4 from './p_img8_4.jpg'
import p_img9_1 from './p_img9_1.jpg'
import p_img9_2 from './p_img9_2.jpg'


import logo from './logo.png'
import cart_icon from './cart_icon.png'
import bin_icon from './bin_icon.png'
import dropdown_icon from './dropdown_icon.png'
import exchange_icon from './exchange_icon.png'
import profile_icon from './profile_icon.png'
import quality_icon from './quality_icon.png'
import search_icon from './search_icon.png'
import star_dull_icon from './star_dull_icon.png'
import star_icon from './star_icon.png'
import support_img from './support_img.png'
import menu_icon from './menu_icon.png'
import razorpay_logo from './razorpay_logo.png'
import stripe_logo from './stripe_logo.png'
import cross_icon from './cross_icon.png'
import hero from './hero_img.jpg'
import logo2 from './logo2.png'

export const assets = {
    logo,
    cart_icon,
    dropdown_icon,
    exchange_icon,
    profile_icon,
    quality_icon,
    search_icon,
    star_dull_icon,
    star_icon,
    bin_icon,
    support_img,
    menu_icon,
    razorpay_logo,
    stripe_logo,
    cross_icon,
    hero,
    logo2
}

export const products = [
    {
        _id: "aaaaa",
        name: "Dawnfire",
        description: "Inspired by the sunrise and the flames, this necklace captures the essence of fire itself — a dance of warmth, light, and bold energy. Each honey-colored bead reflects the golden hour glow, while the natural stones echo the raw, untamed spirit of a flame. Wear it as a reminder of new beginnings, inner strength, and the quiet power that rises with the sun.",
        price: 250,
        image: [p_img1_1, p_img1_2, p_img1_3, p_img1_4],
        category: "neck piece",
        subCategory: ["Necklace"],
        bestseller: false
    },
    {
        _id: "aaaab",
        name: "Earthy Honey Necklace",
        description: "Warm like sunlight and earthy like autumn leaves, this long necklace features honey-toned glass beads paired with natural stone accents. The rich amber hues catch the light beautifully, creating a soft golden glow with every movement.",
        price: 340,
        image: [p_img2_1,p_img2_2,p_img2_3,p_img2_4, p_img2_5],
        category: "Neck piece",
        subCategory: ["Long Necklace"],
        bestseller: true
    },
    {
        _id: "aaaac",
        name: "Greenwoods Choker",
        description: "Crafted with deep green glass beads, natural stones, and warm wooden accents, this choker captures the spirit of the forest. Its earthy palette and raw textures offer a grounded, nature-inspired feel — perfect for those who carry the calm and strength of the earth with them.",
        price: 250,
        image: [p_img3_1, p_img3_2, p_img3_3],
        category: "Neck Piece",
        subCategory: "Choker",
        bestseller: false
    },
    {
        _id: "aaaad",
        name: "Siren Choker",
        description: "This graceful, siren-inspired choker features customizable charms — each one unique and never repeated, making your piece truly one of a kind.",
        price: 280,
        image: [p_img4_1, p_img4_2, p_img4_3, p_img4_4],
        category: "Neck Piece",
        subCategory: "Choker",
        bestseller: true
    },
    {
        _id: "aaaae",
        name: "Siren Necklace - One of a Kind",
        description: "Echoes of the Sea, Made Wearable. This piece captures the rhythm of waves and the serenity of salt-kissed shores. With every bead and curve, it holds the whisper of ocean breezes, the shimmer of sunlit tides, and the mystery of deep waters — a wearable memory of the sea’s timeless beauty.",
        price: 350,
        image: [p_img5_1, p_img5_2, p_img5_3],
        category: "Neck Piece",
        subCategory: "Necklace",
        bestseller: false
    },
    {
        _id: "aaaaf",
        name: "Beachy Shell Necklace",
        description: "Crafted with natural stones, crystals, and seashore shells — this piece captures the essence of the beach, evoking the warmth of sunlit sand and the calm rhythm of the tides.",
        price: 350,
        image: [p_img6_1, p_img6_2, p_img6_3, p_img6_4],
        category: "Neck Piece",
        subCategory: "Necklace",
        bestseller: false
    },
    {
        _id: "aaaag",
        name: "Dainty Necklace - pink and green",
        description: "A delicate blend of soft pink and fresh green seed beads, this dainty necklace captures the sweetness of spring and the charm of handcrafted detail. Lightweight and effortless, it's perfect for layering or adding a subtle pop of color to your everyday look.",
        price: 99,
        image: [p_img7_1, p_img7_2, p_img7_3],
        category: "Neck Piece",
        subCategory: "Dainty Choker",
        bestseller: false
    },
    {
        _id: "aaaah",
        name: "Flower Garden Choker",
        description: "A joyful burst of colors inspired by a blooming garden, this necklace features a playful mix of beads in floral shades. Each piece is handcrafted to capture the essence of wildflowers in full bloom — no two are exactly alike. With customizable options, you can add your own touch and make it uniquely yours.",
        price: 299,
        image: [p_img8_1, p_img8_2, p_img8_3, p_img8_4],
        category: "Neck Piece",
        subCategory: "Choker",
        bestseller: true
    },
    {
        _id: "aaaai",
        name: "Tiny Flower Bracelet",
        description: "Delicate and full of charm, this bracelet features tiny handwoven seed bead flowers that bloom gently around your wrist. Each blossom is a soft nod to springtime and carefree days, making it the perfect accessory for adding a touch of whimsy to your everyday style.",
        price: 150,
        image: [p_img9_1, p_img9_2],
        category: "Bracelet",
        bestseller: true
    },
]