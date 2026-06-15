const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

mongoose.connect("mongodb://127.0.0.1:27017/daktarihub");

const userSchema = new mongoose.Schema({
  name:String,
  email:String,
  password:String,
  role:String
});

const User = mongoose.model("User", userSchema);

async function run(){

  const hash = await bcrypt.hash("admin123",10);

  await User.updateOne(
    { email: "admin@gmail.com" },
    { $set: { password: hash, role:"admin" } }
  );

  console.log("Admin password reset");
  process.exit();
}

run();