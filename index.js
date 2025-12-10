const express = require('express');
const cors = require('cors');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// fake database
const users = [
  {
    email: 'abc@gmail.com',
    password: '123',
  },
  {
    email: 'netflix@gmail.com',
    password: '1234',
  },
  {
    email: 'mani@gmail.com',
    password: '1221',
  },
];

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Wrong username or password',
    });
  }

  return res.json({
    success: true,
    message: 'Login successful',
  });
});

// Render will inject PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
