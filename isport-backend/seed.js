const mongoose = require('mongoose');
const User = require('./models/User');

// ربط MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/isportDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// بيانات تجريبية
const seedUser = new User({
  name: "Minh Nguyen",
  email: "mnguyen@codingdojo.com",
  password: "123456",
  events: {
    past: ["Ultimate Frisbee"],
    future: ["Basketball 3v3", "Volleyball 3v3"]
  }
});

// حفظ البيانات
seedUser.save()
  .then(() => {
    console.log('User seeded successfully!');
    mongoose.connection.close(); // غلق الاتصال بعد الحفظ
  })
  .catch(err => console.error(err));
