import express from 'express';
import cors from 'cors';
import clientesRoutes from './src/routes/clientes.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// RUTAS
app.use('/api', clientesRoutes);

app.listen(3000, () => {
console.log('Servidor corriendo en puerto 3000');
});