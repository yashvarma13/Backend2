const mongoose = require('mongoose');

// ✅ Correct MongoDB connection string
mongoose.connect("mongodb://127.0.0.1:27017/testapp1")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

const userSchema = new mongoose.Schema({
  image: String,
  email: String,
  name: String
});

// ✅ Correct export
module.exports = mongoose.model('user', userSchema);

