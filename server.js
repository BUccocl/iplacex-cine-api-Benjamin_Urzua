import express from 'express';
import cors from 'cors';
import { connectDB } from './src/common/db.js';
import peliculaRoutes from './src/pelicula/routes.js';
import ActorRoutes from './src/actor/routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).send('Bienvenido al cine Iplacex');
});

app.use('/api', peliculaRoutes);
app.use('/api', ActorRoutes);

connectDB()
  .then(() => {
    console.log('Conexión exitosa al clúster eva-u3-express en MongoDB Atlas.');
    app.listen(PORT, () => {
      console.log(`Servidor Express escuchando en el puerto ${PORT} (http://localhost:${PORT})`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar al clúster eva-u3-express en MongoDB Atlas:', error.message);
  });