const mongoose = require('mongoose');
const Book = require('./models/bookModel');

async function runDiagnostics() {
  console.log("⏳ Starting diagnostic query check...");
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/eduverse');
    console.log("🔌 Connected to database successfully!");
    
    // Find all books
    let books = await Book.find().populate('owner', 'name email').sort({ createdAt: -1 });
    console.log("📚 Initial query book count:", books.length);
    
    const seedBooks = [
      {
        title: "Mathematics Class 10 Textbook",
        author: "NCERT Board",
        rating: 4.9,
        reviews: 245,
        price: 180.00,
        coverImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=300&h=400",
        aiMatch: 98,
        type: "used-book"
      },
      {
        title: "Physics Class 12 (Volume I & II)",
        author: "SL Arora",
        rating: 4.8,
        reviews: 189,
        price: 450.00,
        coverImage: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=300&h=400",
        aiMatch: 94,
        type: "used-book"
      },
      {
        title: "Chemistry NCERT Part 1 - Class 11",
        author: "NCERT Board",
        rating: 4.7,
        reviews: 132,
        price: 210.00,
        coverImage: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&q=80&w=300&h=400",
        aiMatch: 91,
        type: "used-book"
      },
      {
        title: "Honeycomb English Textbook - Class 7",
        author: "NCERT Board",
        rating: 4.6,
        reviews: 78,
        price: 120.00,
        coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300&h=400",
        aiMatch: 89,
        type: "used-book"
      },
      {
        title: "Science & Technology - Class 9",
        author: "Lakhmir Singh & Manjit Kaur",
        rating: 4.8,
        reviews: 312,
        price: 350.00,
        coverImage: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=300&h=400",
        aiMatch: 95,
        type: "used-book"
      },
      {
        title: "Marigold English Textbook - Class 1",
        author: "NCERT Board",
        rating: 4.9,
        reviews: 54,
        price: 95.00,
        coverImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=300&h=400",
        aiMatch: 96,
        type: "used-book"
      }
    ];

    const hasOldBooks = books.some(b => b.title.includes("Designing Data-Intensive") || b.price < 50);
    if (books.length === 0 || hasOldBooks) {
      console.log("🌱 Database Marketplace collection is empty or contains USD books. Resetting & Seeding...");
      await Book.deleteMany({});
      await Book.insertMany(seedBooks);
      books = await Book.find().sort({ createdAt: -1 });
      console.log("📚 Seeding completed! Database book count:", books.length);
    } else {
      console.log("✅ Database is already perfectly populated with Class 1-12 textbooks.");
    }
  } catch (err) {
    console.error("❌ Diagnostic failed with error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected.");
  }
}

runDiagnostics();
