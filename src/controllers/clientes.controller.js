import { pool } from '../../db.js';

// OBTENER CLIENTES
export const getClientes = async (req, res) => {
try {
    const [rows] = await pool.query('SELECT * FROM clientes');
    res.json(rows);
} catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
}
};

// CREAR CLIENTE
export const createCliente = async (req, res) => {
try {
    const { nombre_completo, telefono, ciudad } = req.body;

    const [result] = await pool.query(
    'INSERT INTO clientes(nombre_completo, telefono, ciudad) VALUES (?, ?, ?)',
    [nombre_completo, telefono, ciudad]
    );

    res.json({
    id: result.insertId,
    nombre_completo,
telefono,
ciudad
    });
} catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
}
};