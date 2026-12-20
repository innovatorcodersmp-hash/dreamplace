import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const destinations = [
  {
    title: "Srinagar",
    country: "India",
    category: "Mountains",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    notes: "Known for Dal Lake, houseboats, Mughal gardens, and snow-capped Himalayan views.",
  },
  {
    title: "Rishikesh",
    country: "India",
    category: "Hidden Gem",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1592385630106-347e8554b6aa?auto=format&fit=crop&w=1200&q=80",
    notes: "Yoga capital of the world, Ganga Aarti, Laxman Jhula, and river rafting.",
  },
  {
    title: "Darjeeling",
    country: "India",
    category: "Mountains",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    notes: "Famous for tea gardens, the Darjeeling Himalayan Railway, and views of Kanchenjunga.",
  },
  {
    title: "Ooty",
    country: "India",
    category: "Mountains",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
    notes: "Queen of the Nilgiris with botanical gardens, Nilgiri Mountain Railway, and misty hills.",
  },
  {
    title: "Hampi",
    country: "India",
    category: "Historic",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=1200&q=80",
    notes: "UNESCO World Heritage Site featuring ancient Vijayanagara temple ruins and boulder landscapes.",
  },
  {
    title: "Shimla",
    country: "India",
    category: "Mountains",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    notes: "Scenic hill station known for Mall Road, colonial architecture, and Kalka-Shimla toy train.",
  },
  {
    title: "Mussoorie",
    country: "India",
    category: "Mountains",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
    notes: "Queen of the Hills with Kempty Falls, Gun Hill, and panoramic Doon Valley views.",
  },
  {
    title: "Varanasi",
    country: "India",
    category: "Historic",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
    notes: "One of the oldest living cities in the world, famous for its sacred ghats and evening Ganga Aarti.",
  },
  {
    title: "Gulmarg",
    country: "India",
    category: "Mountains",
    status: "WISHLIST",
    imageUrl:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
    notes: "Premier skiing destination in Kashmir with the Gulmarg Gondola and alpine meadows.",
  },
];

async function main() {
  for (const place of destinations) {
    const existing = await prisma.place.findFirst({
      where: { title: place.title, country: place.country },
    });

    if (existing) {
      console.log(`Skipping "${place.title}" (already exists).`);
      continue;
    }

    await prisma.place.create({ data: place });
    console.log(`Added "${place.title}".`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
