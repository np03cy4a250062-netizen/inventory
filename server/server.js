require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');

const { sequelize, User } = require('./models');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const supplierRoutes = require('./routes/supplierRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/suppliers', supplierRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Generic error handler (catches multer errors etc.)
app.use((err, req, res, next) => {
  res.status(400).json({ message: err.message || 'Something went wrong.' });
});

const PORT = process.env.PORT || 5000;

async function start() {
  await sequelize.sync();

  // Seed a default admin user if none exists
  const count = await User.count();
  if (count === 0) {
    const hashed = await bcrypt.hash('admin123', 10);
    await User.create({ username: 'admin', password: hashed });
    console.log('Seeded default admin user -> username: admin, password: admin123');
  }

  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

start();
