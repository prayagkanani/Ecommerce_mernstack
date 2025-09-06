const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Custom image mapping - Add your local images here
const customImages = {
  // Electronics
  'Sony WH-1000XM4 Wireless Headphones': '/images/products/sony-headphones.jpg',
  'Samsung 55-inch 4K Smart TV': '/images/products/samsung-tv.jpg',
  'MacBook Air M2': '/images/products/macbook-air.jpg',
  'DJI Mini 3 Pro Drone': '/images/products/dji-drone.jpg',
  'Nintendo Switch OLED': '/images/products/nintendo-switch.jpg',
  'Canon EOS R6 Mark II': '/images/products/canon-camera.jpg',
  'Apple Watch Series 8': '/images/products/apple-watch.jpg',
  'Bose QuietComfort 45': '/images/products/bose-headphones.jpg',
  'LG 27-inch 4K Monitor': '/images/products/lg-monitor.jpg',
  'GoPro Hero 11 Black': '/images/products/gopro.jpg',
  'Samsung Galaxy Tab S9': '/images/products/samsung-tablet.jpg',
  'Microsoft Surface Laptop 5': '/images/products/surface-laptop.jpg',
  'Sony PlayStation 5': '/images/products/ps5.jpg',
  'iPad Air 5th Generation': '/images/products/ipad-air.jpg',

  // Fashion
  'Nike Air Max 270': '/images/products/nike-shoes.jpg',
  'Levi\'s 501 Original Jeans': '/images/products/levis-jeans.jpg',
  'Adidas Originals T-Shirt': '/images/products/adidas-tshirt.jpg',
  'Ray-Ban Aviator Classic': '/images/products/rayban-sunglasses.jpg',
  'Michael Kors Handbag': '/images/products/mk-handbag.jpg',
  'Converse Chuck Taylor All Star': '/images/products/converse-shoes.jpg',
  'Calvin Klein Underwear Set': '/images/products/ck-underwear.jpg',
  'Fossil Watch': '/images/products/fossil-watch.jpg',
  'H&M Summer Dress': '/images/products/hm-dress.jpg',
  'New Balance 990v5': '/images/products/nb-shoes.jpg',
  'Coach Wallet': '/images/products/coach-wallet.jpg',
  'Tommy Hilfiger Polo Shirt': '/images/products/tommy-polo.jpg',
  'Steve Madden Boots': '/images/products/steve-madden-boots.jpg',
  'Kate Spade Earrings': '/images/products/kate-spade-earrings.jpg',
  'Vans Old Skool': '/images/products/vans-shoes.jpg',

  // Home
  'IKEA Malm Bed Frame': '/images/products/ikea-bed.jpg',
  'KitchenAid Stand Mixer': '/images/products/kitchenaid-mixer.jpg',
  'Philips Hue Smart Bulb Set': '/images/products/philips-bulbs.jpg',
  'West Elm Sofa': '/images/products/west-elm-sofa.jpg',
  'Cuisinart Food Processor': '/images/products/cuisinart-processor.jpg',
  'Target Throw Pillows': '/images/products/throw-pillows.jpg',
  'Wayfair Dining Table': '/images/products/dining-table.jpg',
  'Ninja Air Fryer': '/images/products/ninja-airfryer.jpg',
  'Pottery Barn Rug': '/images/products/pottery-barn-rug.jpg',
  'Dyson V15 Vacuum': '/images/products/dyson-vacuum.jpg',
  'Crate & Barrel Coffee Table': '/images/products/coffee-table.jpg',
  'Breville Espresso Machine': '/images/products/breville-espresso.jpg',
  'Anthropologie Wall Art': '/images/products/wall-art.jpg',
  'Le Creuset Dutch Oven': '/images/products/le-creuset-oven.jpg',
  'Restoration Hardware Lamp': '/images/products/rh-lamp.jpg',

  // Mobiles
  'iPhone 15 Pro': '/images/products/iphone-15-pro.jpg',
  'Samsung Galaxy S24 Ultra': '/images/products/galaxy-s24.jpg',
  'Google Pixel 8': '/images/products/pixel-8.jpg',
  'OnePlus 12': '/images/products/oneplus-12.jpg',
  'Xiaomi 14 Pro': '/images/products/xiaomi-14.jpg',
  'Nothing Phone 2': '/images/products/nothing-phone.jpg',
  'ASUS ROG Phone 7': '/images/products/rog-phone.jpg',
  'Motorola Edge 40': '/images/products/motorola-edge.jpg',
  'Realme GT Neo 5': '/images/products/realme-gt.jpg',
  'Vivo X90 Pro+': '/images/products/vivo-x90.jpg',
  'OPPO Find X6 Pro': '/images/products/oppo-find.jpg',
  'Honor Magic5 Pro': '/images/products/honor-magic.jpg',
  'ZTE Axon 50 Ultra': '/images/products/zte-axon.jpg',
  'iQOO 11': '/images/products/iqoo-11.jpg',

  // Books
  'The Alchemist by Paulo Coelho': '/images/products/alchemist-book.jpg',
  'Atomic Habits by James Clear': '/images/products/atomic-habits.jpg',
  'The 7 Habits of Highly Effective People': '/images/products/7-habits.jpg',
  'Rich Dad Poor Dad by Robert Kiyosaki': '/images/products/rich-dad.jpg',
  'The Power of Now by Eckhart Tolle': '/images/products/power-of-now.jpg',
  'Think and Grow Rich by Napoleon Hill': '/images/products/think-grow-rich.jpg',
  'The Subtle Art of Not Giving a F*ck': '/images/products/subtle-art.jpg',
  'Deep Work by Cal Newport': '/images/products/deep-work.jpg',
  'The Psychology of Money by Morgan Housel': '/images/products/psychology-money.jpg',
  'Zero to One by Peter Thiel': '/images/products/zero-to-one.jpg',
  'The Lean Startup by Eric Ries': '/images/products/lean-startup.jpg',
  'Good to Great by Jim Collins': '/images/products/good-to-great.jpg',
  'The Art of War by Sun Tzu': '/images/products/art-of-war.jpg',
  'Meditations by Marcus Aurelius': '/images/products/meditations.jpg',
  'The Four Agreements by Don Miguel Ruiz': '/images/products/four-agreements.jpg',

  // Sports
  'Wilson Pro Staff Tennis Racket': '/images/products/wilson-racket.jpg',
  'Nike Basketball': '/images/products/nike-basketball.jpg',
  'Adidas Predator Soccer Cleats': '/images/products/adidas-cleats.jpg',
  'Callaway Golf Club Set': '/images/products/callaway-golf.jpg',
  'Under Armour Training Shoes': '/images/products/ua-shoes.jpg',
  'Yoga Mat Premium': '/images/products/yoga-mat.jpg',
  'Bowflex SelectTech Dumbbells': '/images/products/bowflex-dumbbells.jpg',
  'Garmin Forerunner 945': '/images/products/garmin-watch.jpg',
  'Speedo Competition Swimsuit': '/images/products/speedo-swimsuit.jpg',
  'Bauer Supreme Hockey Stick': '/images/products/bauer-stick.jpg',
  'Nike Mercurial Vapor': '/images/products/nike-cleats.jpg',
  'Ping G425 Driver': '/images/products/ping-driver.jpg',
  'Lululemon Align Leggings': '/images/products/lululemon-leggings.jpg',
  'Rogue Fitness Barbell': '/images/products/rogue-barbell.jpg',
  'Brooks Ghost Running Shoes': '/images/products/brooks-shoes.jpg'
};

// Function to get custom image or fallback to placeholder
const getImage = (productName) => {
  return customImages[productName] || '/images/products/placeholder.jpg';
};

const sampleProducts = [
  // Electronics
  {
    name: "Sony WH-1000XM4 Wireless Headphones",
    price: 349.99,
    category: "Electronics",
    image: getImage("Sony WH-1000XM4 Wireless Headphones"),
    description: "Industry-leading noise canceling wireless headphones with 30-hour battery life and exceptional sound quality.",
    stock: 50,
    rating: 4.8,
    reviews: 1250
  },
  {
    name: "Samsung 55-inch 4K Smart TV",
    price: 699.99,
    category: "Electronics",
    image: getImage("Samsung 55-inch 4K Smart TV"),
    description: "Crystal clear 4K resolution with smart features and built-in streaming apps.",
    stock: 30,
    rating: 4.6,
    reviews: 890
  },
  {
    name: "MacBook Air M2",
    price: 1199.99,
    category: "Electronics",
    image: getImage("MacBook Air M2"),
    description: "Powerful laptop with Apple M2 chip, perfect for work and creativity.",
    stock: 25,
    rating: 4.9,
    reviews: 2100
  },
  {
    name: "DJI Mini 3 Pro Drone",
    price: 759.99,
    category: "Electronics",
    image: getImage("DJI Mini 3 Pro Drone"),
    description: "Ultra-lightweight drone with 4K camera and extended flight time.",
    stock: 40,
    rating: 4.7,
    reviews: 567
  },
  {
    name: "Nintendo Switch OLED",
    price: 349.99,
    category: "Electronics",
    image: getImage("Nintendo Switch OLED"),
    description: "Gaming console with vibrant OLED screen and enhanced audio.",
    stock: 60,
    rating: 4.8,
    reviews: 890
  },
  {
    name: "Canon EOS R6 Mark II",
    price: 2499.99,
    category: "Electronics",
    image: getImage("Canon EOS R6 Mark II"),
    description: "Full-frame mirrorless camera with advanced autofocus and 4K video.",
    stock: 20,
    rating: 4.9,
    reviews: 234
  },
  {
    name: "Apple Watch Series 8",
    price: 399.99,
    category: "Electronics",
    image: getImage("Apple Watch Series 8"),
    description: "Smartwatch with health monitoring and fitness tracking features.",
    stock: 80,
    rating: 4.7,
    reviews: 1200
  },
  {
    name: "Bose QuietComfort 45",
    price: 329.99,
    category: "Electronics",
    image: getImage("Bose QuietComfort 45"),
    description: "Premium noise-canceling headphones with exceptional comfort.",
    stock: 45,
    rating: 4.6,
    reviews: 678
  },
  {
    name: "LG 27-inch 4K Monitor",
    price: 399.99,
    category: "Electronics",
    image:getImage("LG 27-inch 4K Monitor"),
    description: "Professional monitor with HDR support and USB-C connectivity.",
    stock: 35,
    rating: 4.5,
    reviews: 456
  },
  {
    name: "GoPro Hero 11 Black",
    price: 499.99,
    category: "Electronics",
    image: getImage("GoPro Hero 11 Black"),
    description: "Action camera with 5.3K video and advanced stabilization.",
    stock: 55,
    rating: 4.8,
    reviews: 789
  },
  {
    name: "Samsung Galaxy Tab S9",
    price: 799.99,
    category: "Electronics",
    image: getImage("Samsung Galaxy Tab S9"),
    description: "Premium Android tablet with S Pen and AMOLED display.",
    stock: 30,
    rating: 4.7,
    reviews: 345
  },
  {
    name: "Microsoft Surface Laptop 5",
    price: 999.99,
    category: "Electronics",
    image:getImage("Microsoft Surface Laptop 5"),
    description: "Sleek laptop with touchscreen and premium build quality.",
    stock: 25,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "Sony PlayStation 5",
    price: 499.99,
    category: "Electronics",
    image:getImage("Sony PlayStation 5"),
    description: "Next-gen gaming console with lightning-fast loading and ray tracing.",
    stock: 15,
    rating: 4.9,
    reviews: 1500
  },
  {
    name: "iPad Air 5th Generation",
    price: 599.99,
    category: "Electronics",
    image:getImage("iPad Air 5th Generation"),
    description: "Powerful tablet with M1 chip and all-day battery life.",
    stock: 70,
    rating: 4.8,
    reviews: 890
  },

  // Fashion
  {
    name: "Nike Air Max 270",
    price: 129.99,
    category: "Fashion",
    image:getImage("Nike Air Max 270"),
    description: "Comfortable running shoes with Air Max technology for maximum cushioning.",
    stock: 100,
    rating: 4.5,
    reviews: 567
  },
  {
    name: "Levi's 501 Original Jeans",
    price: 89.99,
    category: "Fashion",
    image: getImage("Levi's 501 Original Jeans"),
    description: "Classic straight-leg jeans with timeless style and durability.",
    stock: 200,
    rating: 4.4,
    reviews: 432
  },
  {
    name: "Adidas Originals T-Shirt",
    price: 34.99,
    category: "Fashion",
    image:getImage("Adidas Originals T-Shirt"),
    description: "Comfortable cotton t-shirt with classic Adidas branding.",
    stock: 150,
    rating: 4.3,
    reviews: 298
  },
  {
    name: "Ray-Ban Aviator Classic",
    price: 169.99,
    category: "Fashion",
    image:getImage("Ray-Ban Aviator Classic"),
    description: "Iconic aviator sunglasses with gold frame and green lenses.",
    stock: 80,
    rating: 4.7,
    reviews: 456
  },
  {
    name: "Michael Kors Handbag",
    price: 299.99,
    category: "Fashion",
    image: getImage("Michael Kors Handbag"),
    description: "Elegant leather handbag with gold hardware and spacious interior.",
    stock: 45,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "Converse Chuck Taylor All Star",
    price: 59.99,
    category: "Fashion",
    image: getImage("Converse Chuck Taylor All Star"),
    description: "Classic canvas sneakers with rubber toe cap and iconic design.",
    stock: 120,
    rating: 4.4,
    reviews: 678
  },
  {
    name: "Calvin Klein Underwear Set",
    price: 49.99,
    category: "Fashion",
    image:getImage("Calvin Klein Underwear Set"),
    description: "Premium cotton underwear with comfortable fit and modern design.",
    stock: 200,
    rating: 4.5,
    reviews: 345
  },
  {
    name: "Fossil Watch",
    price: 199.99,
    category: "Fashion",
    image:getImage("Fossil Watch"),
    description: "Classic leather strap watch with chronograph functionality.",
    stock: 60,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "H&M Summer Dress",
    price: 39.99,
    category: "Fashion",
    image: getImage("H&M Summer Dress"),
    description: "Lightweight summer dress with floral pattern and adjustable straps.",
    stock: 150,
    rating: 4.3,
    reviews: 189
  },
  {
    name: "New Balance 990v5",
    price: 184.99,
    category: "Fashion",
    image: getImage("New Balance 990v5"),
    description: "Premium running shoes with ENCAP midsole technology.",
    stock: 75,
    rating: 4.7,
    reviews: 456
  },
  {
    name: "Coach Wallet",
    price: 89.99,
    category: "Fashion",
    image: getImage("Coach Wallet"),
    description: "Genuine leather wallet with multiple card slots and coin pocket.",
    stock: 90,
    rating: 4.5,
    reviews: 234
  },
  {
    name: "Tommy Hilfiger Polo Shirt",
    price: 69.99,
    category: "Fashion",
    image: getImage("Tommy Hilfiger Polo Shirt"),
    description: "Classic polo shirt with embroidered logo and comfortable fit.",
    stock: 110,
    rating: 4.4,
    reviews: 345
  },
  {
    name: "Steve Madden Boots",
    price: 129.99,
    category: "Fashion",
    image: getImage("Steve Madden Boots"),
    description: "Ankle boots with block heel and side zipper closure.",
    stock: 65,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "Kate Spade Earrings",
    price: 79.99,
    category: "Fashion",
    image:getImage("Kate Spade Earrings"),
    description: "Elegant stud earrings with crystal embellishments.",
    stock: 120,
    rating: 4.5,
    reviews: 189
  },
  {
    name: "Vans Old Skool",
    price: 64.99,
    category: "Fashion",
    image: getImage("Vans Old Skool"),
    description: "Classic skate shoes with side stripe and durable canvas upper.",
    stock: 95,
    rating: 4.4,
    reviews: 456
  },

  // Home
  {
    name: "IKEA Malm Bed Frame",
    price: 199.99,
    category: "Home",
    image:getImage("IKEA Malm Bed Frame"),
    description: "Modern bed frame with clean lines and under-bed storage.",
    stock: 40,
    rating: 4.2,
    reviews: 156
  },
  {
    name: "KitchenAid Stand Mixer",
    price: 399.99,
    category: "Home",
    image: getImage("KitchenAid Stand Mixer"),
    description: "Professional stand mixer perfect for baking and cooking enthusiasts.",
    stock: 35,
    rating: 4.7,
    reviews: 890
  },
  {
    name: "Philips Hue Smart Bulb Set",
    price: 79.99,
    category: "Home",
    image: getImage("Philips Hue Smart Bulb Set"),
    description: "Smart LED bulbs with 16 million colors and voice control compatibility.",
    stock: 80,
    rating: 4.6,
    reviews: 445
  },
  {
    name: "West Elm Sofa",
    price: 1299.99,
    category: "Home",
    image:getImage("West Elm Sofa"),
    description: "Modern sectional sofa with premium fabric and comfortable cushions.",
    stock: 25,
    rating: 4.8,
    reviews: 234
  },
  {
    name: "Cuisinart Food Processor",
    price: 149.99,
    category: "Home",
    image: getImage("Cuisinart Food Processor"),
    description: "11-cup food processor with multiple blades and attachments.",
    stock: 60,
    rating: 4.5,
    reviews: 345
  },
  {
    name: "Target Throw Pillows",
    price: 24.99,
    category: "Home",
    image:getImage("Target Throw Pillows"),
    description: "Decorative throw pillows with removable covers and soft filling.",
    stock: 200,
    rating: 4.3,
    reviews: 189
  },
  {
    name: "Wayfair Dining Table",
    price: 599.99,
    category: "Home",
    image: getImage("Wayfair Dining Table"),
    description: "Solid wood dining table with seating for 6-8 people.",
    stock: 30,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "Ninja Air Fryer",
    price: 89.99,
    category: "Home",
    image: getImage("Ninja Air Fryer"),
    description: "4-quart air fryer with digital controls and multiple cooking functions.",
    stock: 75,
    rating: 4.7,
    reviews: 456
  },
  {
    name: "Pottery Barn Rug",
    price: 299.99,
    category: "Home",
    image:getImage("Pottery Barn Rug"),
    description: "Hand-knotted wool rug with traditional Persian design.",
    stock: 20,
    rating: 4.8,
    reviews: 123
  },
  {
    name: "Dyson V15 Vacuum",
    price: 699.99,
    category: "Home",
    image:getImage("Dyson V15 Vacuum"),
    description: "Cordless stick vacuum with laser dust detection and 60-minute runtime.",
    stock: 40,
    rating: 4.9,
    reviews: 567
  },
  {
    name: "Crate & Barrel Coffee Table",
    price: 449.99,
    category: "Home",
    image:getImage("Crate & Barrel Coffee Table"),
    description: "Modern coffee table with storage shelf and clean geometric design.",
    stock: 35,
    rating: 4.5,
    reviews: 234
  },
  {
    name: "Breville Espresso Machine",
    price: 899.99,
    category: "Home",
    image:getImage("Breville Espresso Machine"),
    description: "Semi-automatic espresso machine with built-in grinder and milk frother.",
    stock: 25,
    rating: 4.8,
    reviews: 345
  },
  {
    name: "Anthropologie Wall Art",
    price: 89.99,
    category: "Home",
    image: getImage("Anthropologie Wall Art"),
    description: "Framed botanical print with vintage-inspired design and gold frame.",
    stock: 80,
    rating: 4.4,
    reviews: 189
  },
  {
    name: "Le Creuset Dutch Oven",
    price: 399.99,
    category: "Home",
    image:getImage("Le Creuset Dutch Oven"),
    description: "Enameled cast iron Dutch oven perfect for braising and slow cooking.",
    stock: 45,
    rating: 4.9,
    reviews: 456
  },
  {
    name: "Restoration Hardware Lamp",
    price: 299.99,
    category: "Home",
    image: getImage("Restoration Hardware Lamp"),
    description: "Industrial-style table lamp with adjustable arm and vintage aesthetic.",
    stock: 30,
    rating: 4.6,
    reviews: 234
  },

  // Mobiles
  {
    name: "iPhone 15 Pro",
    price: 999.99,
    category: "Mobiles",
    image:getImage("iPhone 15 Pro"),
    description: "Latest iPhone with A17 Pro chip, titanium design, and pro camera system.",
    stock: 60,
    rating: 4.9,
    reviews: 3200
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    price: 1199.99,
    category: "Mobiles",
    image: getImage("Samsung Galaxy S24 Ultra"),
    description: "Premium Android flagship with S Pen and advanced AI features.",
    stock: 45,
    rating: 4.8,
    reviews: 2100
  },
  {
    name: "Google Pixel 8",
    price: 699.99,
    category: "Mobiles",
    image:getImage("Google Pixel 8"),
    description: "Pure Android experience with exceptional camera capabilities.",
    stock: 55,
    rating: 4.7,
    reviews: 890
  },
  {
    name: "OnePlus 12",
    price: 799.99,
    category: "Mobiles",
    image:getImage("OnePlus 12"),
    description: "Flagship killer with Hasselblad camera and fast charging.",
    stock: 40,
    rating: 4.6,
    reviews: 567
  },
  {
    name: "Xiaomi 14 Pro",
    price: 899.99,
    category: "Mobiles",
    image: getImage("Xiaomi 14 Pro"),
    description: "Premium Android phone with Leica optics and Snapdragon 8 Gen 3.",
    stock: 35,
    rating: 4.7,
    reviews: 456
  },
  {
    name: "Nothing Phone 2",
    price: 599.99,
    category: "Mobiles",
    image: getImage("Nothing Phone 2"),
    description: "Unique design with Glyph interface and clean Android experience.",
    stock: 50,
    rating: 4.5,
    reviews: 234
  },
  {
    name: "ASUS ROG Phone 7",
    price: 999.99,
    category: "Mobiles",
    image: getImage("ASUS ROG Phone 7"),
    description: "Gaming phone with 165Hz display and advanced cooling system.",
    stock: 25,
    rating: 4.8,
    reviews: 345
  },
  {
    name: "Motorola Edge 40",
    price: 499.99,
    category: "Mobiles",
    image: getImage("Motorola Edge 40"),
    description: "Mid-range phone with 144Hz display and 68W charging.",
    stock: 70,
    rating: 4.4,
    reviews: 189
  },
  {
    name: "Realme GT Neo 5",
    price: 449.99,
    category: "Mobiles",
    image: getImage("Realme GT Neo 5"),
    description: "Budget flagship with 240W charging and Snapdragon 8+ Gen 1.",
    stock: 80,
    rating: 4.3,
    reviews: 234
  },
  {
    name: "Vivo X90 Pro+",
    price: 1099.99,
    category: "Mobiles",
    image:getImage("Vivo X90 Pro+"),
    description: "Camera-focused phone with Zeiss optics and V2 imaging chip.",
    stock: 30,
    rating: 4.7,
    reviews: 345
  },
  {
    name: "OPPO Find X6 Pro",
    price: 1199.99,
    category: "Mobiles",
    image: getImage("OPPO Find X6 Pro"),
    description: "Premium phone with MariSilicon X chip and 2K display.",
    stock: 25,
    rating: 4.8,
    reviews: 234
  },
  {
    name: "Honor Magic5 Pro",
    price: 899.99,
    category: "Mobiles",
    image: getImage("Honor Magic5 Pro"),
    description: "Flagship with 50MP triple camera and 5100mAh battery.",
    stock: 40,
    rating: 4.6,
    reviews: 189
  },
  {
    name: "ZTE Axon 50 Ultra",
    price: 649.99,
    category: "Mobiles",
    image: getImage("ZTE Axon 50 Ultra"),
    description: "Under-display camera phone with Snapdragon 8 Gen 2.",
    stock: 35,
    rating: 4.5,
    reviews: 123
  },
  {
    name: "iQOO 11",
    price: 749.99,
    category: "Mobiles",
    image: getImage("iQOO 11"),
    description: "Performance-focused phone with 200W charging and gaming features.",
    stock: 45,
    rating: 4.6,
    reviews: 234
  },

  // Books
  {
    name: "The Alchemist by Paulo Coelho",
    price: 14.99,
    category: "Books",
    image: getImage("The Alchemist by Paulo Coelho"),
    description: "Inspirational novel about following your dreams and listening to your heart.",
    stock: 200,
    rating: 4.5,
    reviews: 15600
  },
  {
    name: "Atomic Habits by James Clear",
    price: 16.99,
    category: "Books",
    image: getImage("Atomic Habits by James Clear"),
    description: "Transform your life with tiny changes that lead to remarkable results.",
    stock: 180,
    rating: 4.8,
    reviews: 8900
  },
  {
    name: "The 7 Habits of Highly Effective People",
    price: 19.99,
    category: "Books",
    image: getImage("The 7 Habits of Highly Effective People"),
    description: "Stephen Covey's classic guide to personal and professional effectiveness.",
    stock: 150,
    rating: 4.7,
    reviews: 5600
  },
  {
    name: "Rich Dad Poor Dad by Robert Kiyosaki",
    price: 17.99,
    category: "Books",
    image:getImage("Rich Dad Poor Dad by Robert Kiyosaki"),
    description: "Personal finance classic about building wealth and financial literacy.",
    stock: 120,
    rating: 4.6,
    reviews: 3400
  },
  {
    name: "The Power of Now by Eckhart Tolle",
    price: 15.99,
    category: "Books",
    image: getImage("The Power of Now by Eckhart Tolle"),
    description: "Spiritual guide to living in the present moment and finding inner peace.",
    stock: 180,
    rating: 4.8,
    reviews: 7800
  },
  {
    name: "Think and Grow Rich by Napoleon Hill",
    price: 12.99,
    category: "Books",
    image: getImage("Think and Grow Rich by Napoleon Hill"),
    description: "Timeless principles for achieving success and building wealth.",
    stock: 200,
    rating: 4.5,
    reviews: 4500
  },
  {
    name: "The Subtle Art of Not Giving a F*ck",
    price: 18.99,
    category: "Books",
    image:getImage("The Subtle Art of Not Giving a F*ck"),
    description: "Mark Manson's counterintuitive approach to living a good life.",
    stock: 160,
    rating: 4.4,
    reviews: 3200
  },
  {
    name: "Deep Work by Cal Newport",
    price: 16.99,
    category: "Books",
    image: getImage("Deep Work by Cal Newport"),
    description: "Rules for focused success in a distracted world.",
    stock: 140,
    rating: 4.6,
    reviews: 2800
  },
  {
    name: "The Psychology of Money by Morgan Housel",
    price: 19.99,
    category: "Books",
    image: getImage("The Psychology of Money by Morgan Housel"),
    description: "Timeless lessons on wealth, greed, and happiness.",
    stock: 110,
    rating: 4.8,
    reviews: 4100
  },
  {
    name: "Zero to One by Peter Thiel",
    price: 21.99,
    category: "Books",
    image: getImage("Zero to One by Peter Thiel"),
    description: "Notes on startups, or how to build the future.",
    stock: 90,
    rating: 4.7,
    reviews: 2300
  },
  {
    name: "The Lean Startup by Eric Ries",
    price: 20.99,
    category: "Books",
    image: getImage("The Lean Startup by Eric Ries"),
    description: "How constant innovation creates radically successful businesses.",
    stock: 130,
    rating: 4.6,
    reviews: 3600
  },
  {
    name: "Good to Great by Jim Collins",
    price: 22.99,
    category: "Books",
    image: getImage("Good to Great by Jim Collins"),
    description: "Why some companies make the leap and others don't.",
    stock: 100,
    rating: 4.7,
    reviews: 2800
  },
  {
    name: "The Art of War by Sun Tzu",
    price: 9.99,
    category: "Books",
    image:getImage("The Art of War by Sun Tzu"),
    description: "Ancient Chinese text on military strategy and tactics.",
    stock: 250,
    rating: 4.5,
    reviews: 1200
  },
  {
    name: "Meditations by Marcus Aurelius",
    price: 11.99,
    category: "Books",
    image: getImage("Meditations by Marcus Aurelius"),
    description: "Personal writings of the Roman Emperor on Stoic philosophy.",
    stock: 180,
    rating: 4.8,
    reviews: 3400
  },
  {
    name: "The Four Agreements by Don Miguel Ruiz",
    price: 13.99,
    category: "Books",
    image: getImage("The Four Agreements by Don Miguel Ruiz"),
    description: "Practical guide to personal freedom and happiness.",
    stock: 160,
    rating: 4.6,
    reviews: 2900
  },

  // Sports
  {
    name: "Wilson Pro Staff Tennis Racket",
    price: 249.99,
    category: "Sports",
    image: getImage("Wilson Pro Staff Tennis Racket"),
    description: "Professional tennis racket used by top players worldwide.",
    stock: 70,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "Nike Basketball",
    price: 64.99,
    category: "Sports",
    image:getImage("Nike Basketball"),
    description: "Official size and weight basketball for indoor and outdoor play.",
    stock: 120,
    rating: 4.4,
    reviews: 189
  },
  {
    name: "Adidas Predator Soccer Cleats",
    price: 199.99,
    category: "Sports",
    image:getImage("Adidas Predator Soccer Cleats"),
    description: "Professional soccer cleats with innovative control technology.",
    stock: 85,
    rating: 4.7,
    reviews: 456
  },
  {
    name: "Callaway Golf Club Set",
    price: 899.99,
    category: "Sports",
    image: getImage("Callaway Golf Club Set"),
    description: "Complete golf club set with bag and all essential clubs.",
    stock: 30,
    rating: 4.8,
    reviews: 234
  },
  {
    name: "Under Armour Training Shoes",
    price: 129.99,
    category: "Sports",
    image: getImage("Under Armour Training Shoes"),
    description: "Cross-training shoes with lightweight cushioning and stability.",
    stock: 95,
    rating: 4.5,
    reviews: 345
  },
  {
    name: "Yoga Mat Premium",
    price: 49.99,
    category: "Sports",
    image: getImage("Yoga Mat Premium"),
    description: "Non-slip yoga mat with alignment lines and carrying strap.",
    stock: 150,
    rating: 4.6,
    reviews: 567
  },
  {
    name: "Bowflex SelectTech Dumbbells",
    price: 399.99,
    category: "Sports",
    image: getImage("Bowflex SelectTech Dumbbells"),
    description: "Adjustable dumbbells from 5 to 52.5 pounds in 2.5-pound increments.",
    stock: 40,
    rating: 4.8,
    reviews: 234
  },
  {
    name: "Garmin Forerunner 945",
    price: 599.99,
    category: "Sports",
    image:getImage("Garmin Forerunner 945"),
    description: "Premium GPS running watch with advanced training metrics.",
    stock: 25,
    rating: 4.9,
    reviews: 345
  },
  {
    name: "Speedo Competition Swimsuit",
    price: 89.99,
    category: "Sports",
    image: getImage("Speedo Competition Swimsuit"),
    description: "Professional competition swimsuit with hydrodynamic design.",
    stock: 110,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "Bauer Supreme Hockey Stick",
    price: 299.99,
    category: "Sports",
    image: getImage("Bauer Supreme Hockey Stick"),
    description: "Professional hockey stick with advanced blade technology.",
    stock: 35,
    rating: 4.7,
    reviews: 189
  },
  {
    name: "Nike Mercurial Vapor",
    price: 274.99,
    category: "Sports",
    image: getImage("Nike Mercurial Vapor"),
    description: "Lightweight soccer cleats designed for speed and agility.",
    stock: 75,
    rating: 4.8,
    reviews: 456
  },
  {
    name: "Ping G425 Driver",
    price: 499.99,
    category: "Sports",
    image: getImage("Ping G425 Driver"),
    description: "Premium golf driver with adjustable loft and weight technology.",
    stock: 20,
    rating: 4.9,
    reviews: 234
  },
  {
    name: "Lululemon Align Leggings",
    price: 98.99,
    category: "Sports",
    image: getImage("Lululemon Align Leggings"),
    description: "Buttery-soft leggings perfect for yoga and low-impact activities.",
    stock: 120,
    rating: 4.7,
    reviews: 890
  },
  {
    name: "Rogue Fitness Barbell",
    price: 299.99,
    category: "Sports",
    image: getImage("Rogue Fitness Barbell"),
    description: "Olympic weightlifting barbell with knurling and rotating sleeves.",
    stock: 45,
    rating: 4.8,
    reviews: 345
  },
  {
    name: "Brooks Ghost Running Shoes",
    price: 129.99,
    category: "Sports",
    image: getImage("Brooks Ghost Running Shoes"),
    description: "Neutral running shoes with DNA LOFT cushioning technology.",
    stock: 85,
    rating: 4.6,
    reviews: 567
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mycart', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const result = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${result.length} products`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
