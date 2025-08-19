
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const nodemailer = require('nodemailer');
const usuariosRouter = require('./routes/usuarios.routes');
const User = require('./models/User');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));


const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// API REST y página inicial de usuarios
app.use('/', usuariosRouter);

// Ruta para buscar usuarios cercanos
app.get('/cercanos/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  const radio = parseInt(req.query.radio) || 5000;
  const cercanos = await User.find({
    _id: { $ne: user._id },
    location: {
      $near: {
        $geometry: user.location,
        $maxDistance: radio
      }
    }
  }).limit(20);
  res.json({ correos: cercanos.map(u => u.correo), users: cercanos });
});

// Ruta para enviar correo a un usuario
app.post('/contactar', async (req, res) => {
  const { correo, asunto, mensaje } = req.body;
  await transporter.sendMail({ to: correo, subject: asunto, text: mensaje });
  res.redirect('/');
});

// Ruta para promocionar (enviar a varios)
app.post('/promocionar', async (req, res) => {
  const { correos, asunto, mensaje } = req.body;
  await transporter.sendMail({ to: correos.split(','), subject: asunto, text: mensaje });
  res.redirect('/');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
