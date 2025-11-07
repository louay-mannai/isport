const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // استدعاء mongoose
const User = require('./models/User'); // استدعاء موديل المستخدم

const app = express();
app.use(cors());
app.use(express.json()); // باش Node.js يعرف يقرا JSON

// -------------------
// ربط MongoDB المحلي
// -------------------
mongoose.connect('mongodb://127.0.0.1:27017/isportDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// -------------------
// route جلب بيانات المستخدم
// -------------------
app.get('/users/2', async (req, res) => {
  try {
    // هنا نستعمل ID حقيقي من قاعدة البيانات
    const user = await User.findOne({ _id: "6907b80fdc7b88dbb1649a72" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------
// تشغيل السيرفر
// -------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
