import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const initialProducts = [
  { name: 'Cyber Neon Sneakers', price: 129.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400' },
  { name: 'Quantum Smart Watch', price: 299.99, category: 'Tech', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400' },
  { name: 'Aero Noise-Cancelling Headphones', price: 199.99, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400' },
  { name: 'Prism Gaming Mouse', price: 89.99, category: 'Gaming', image: 'https://images.unsplash.com/photo-1527664557558-a2b352fcf203?auto=format&fit=crop&q=80&w=400' },
];

export const seedDatabase = async () => {
  try {
    for (const product of initialProducts) {
      await addDoc(collection(db, "products"), product);
    }
    console.log("Database seeded successfully!");
  } catch (e) {
    console.error("Error seeding database: ", e);
  }
};
