const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Catálogo de cafetería
const drinks = [
  { id: 1, name: 'Latte Vainilla', category: 'Café Caliente' },
  { id: 2, name: 'Cold Brew Caramelo', category: 'Café Frío' },
  { id: 3, name: 'Matcha Latte', category: 'Té y Matcha' },
  { id: 4, name: 'Croissant de Chocolate', category: 'Repostería' }
];

// Endpoint GET con filtrado por querystring: /menu?q=latte
app.get('/menu', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase();

  if (!q) {
    return res.json(drinks);
  }

  const filtered = drinks.filter(
    (drink) =>
      drink.name.toLowerCase().includes(q) ||
      drink.category.toLowerCase().includes(q)
  );

  res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`API de cafetería corriendo en http://localhost:${PORT}`);
});
             
