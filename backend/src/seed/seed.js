require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const Craft = require("../models/craft");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteMany();
  await Craft.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  const craftsman = await User.create({
    name: "Anu Crafts",
    email: "craft@ecocraft.com",
    passwordHash,
    role: "craftsman",
  });

  await Craft.create({
    title: "Bottle Planter",
    description: "Made from recycled plastic bottle.",
    materials: ["plastic", "rope"],
    steps: ["Cut bottle", "Decorate", "Add soil"],
    price: 120,
    craftsman: craftsman._id,
  });

  console.log("Seeded successfully!");
  process.exit();
}

seed();
