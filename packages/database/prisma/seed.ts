import { PrismaClient, Role, VendorStatus } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

const generateSlug = (name: string) => {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + uuidv4().slice(0, 6);
};

const main = async () => {
  console.log('🌱 Starting database seed...');

  // 1. Create Admin User
  const admin = await prisma.user.upsert({
    where: { email: 'admin@luxevend.com' },
    update: {},
    create: {
      email: 'admin@luxevend.com',
      name: 'LuxeVend Admin',
      passwordHash: 'hashed_password_placeholder',
      role: Role.ADMIN,
    },
  });
  console.log('✅ Admin user created.');

  // 2. Create Vendor User & Profile
  const vendorUser = await prisma.user.upsert({
    where: { email: 'vendor@luxevend.com' },
    update: {},
    create: {
      email: 'vendor@luxevend.com',
      name: 'Premium Vendor',
      passwordHash: 'hashed_password_placeholder',
      role: Role.VENDOR,
      vendorProfile: {
        create: {
          storeName: 'LuxeVend Official Store',
          description: 'The official store for premium LuxeVend products.',
          status: VendorStatus.ACTIVE,
        }
      }
    },
    include: { vendorProfile: true }
  });
  console.log('✅ Vendor created.');

  const vendorId = vendorUser.vendorProfile!.id;

  // 3. Create Categories
  const categoryNames = [
    'Fashion', 'Electronics', 'Beauty', 'Home', 'Grocery', 'Sports', 'Automotive', 'Luxury Collection'
  ];
  
  const categories: Record<string, string> = {};

  for (const name of categoryNames) {
    const category = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name, description: `Premium ${name} category` }
    });
    categories[name] = category.id;
  }
  console.log('✅ Categories created.');

  // 4. Generate 400 Products
  console.log('📦 Generating 400 products... This might take a moment.');
  
  const adjectives = ['Premium', 'Luxury', 'Elite', 'Signature', 'Classic', 'Modern', 'Sleek', 'Ultra', 'Pro', 'Max'];
  const productTypes: Record<string, string[]> = {
    'Fashion': ['Jacket', 'Watch', 'Shoes', 'Suit', 'Dress', 'Bag', 'Sunglasses'],
    'Electronics': ['Smartphone', 'Laptop', 'Headphones', 'Tablet', 'Smartwatch', 'Camera'],
    'Beauty': ['Perfume', 'Serum', 'Moisturizer', 'Lipstick', 'Cologne'],
    'Home': ['Sofa', 'Lamp', 'Vase', 'Rug', 'Dining Table'],
    'Grocery': ['Organic Coffee', 'Truffle Oil', 'Artisan Chocolate', 'Saffron'],
    'Luxury Collection': ['Diamond Ring', 'Gold Cufflinks', 'Platinum Watch', 'Designer Tote'],
    'Sports': ['Tennis Racket', 'Golf Clubs', 'Yoga Mat', 'Dumbbell Set'],
    'Automotive': ['Leather Seat Covers', 'Car Perfume', 'Dash Cam', 'Alloy Wheels']
  };

  let productCount = 0;

  for (const [categoryName, types] of Object.entries(productTypes)) {
    const categoryId = categories[categoryName];
    // Generate ~50 products per category
    for (let i = 0; i < 50; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
      const name = `${adj} ${type} ${uuidv4().slice(0, 4).toUpperCase()}`;
      
      const basePrice = Math.floor(Math.random() * 5000) + 50; // $50 to $5050
      
      const product = await prisma.product.create({
        data: {
          vendorId,
          categoryId,
          name,
          slug: generateSlug(name),
          description: `Experience the ultimate luxury with our ${name}. Crafted with precision and the finest materials.`,
          basePrice,
          brand: 'LuxeVend Exclusive',
          tags: [categoryName.toLowerCase(), 'premium', 'luxury'],
          images: [
            `https://picsum.photos/seed/${uuidv4()}/800/800`,
            `https://picsum.photos/seed/${uuidv4()}/800/800`
          ],
          isPublished: true,
          variants: {
            create: [
              { sku: `SKU-${uuidv4().slice(0, 8)}`, name: 'Standard', price: basePrice, stock: 100 },
              { sku: `SKU-${uuidv4().slice(0, 8)}`, name: 'Premium', price: basePrice * 1.2, stock: 50 },
            ]
          }
        }
      });
      productCount++;
    }
  }

  console.log(`✅ ${productCount} products created successfully.`);
  console.log('🎉 Seeding finished.');
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
