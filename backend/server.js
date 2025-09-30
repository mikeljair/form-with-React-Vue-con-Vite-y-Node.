const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Función para validar usuario
function validateUser(data, isUpdate = false) {
    const errors = [];

    // Para update, no todos los campos son obligatorios
    if (!isUpdate || data.dni !== undefined) {
        if (!data.dni || typeof data.dni !== 'string' || !/^\d+$/.test(data.dni)) {
            errors.push('DNI inválido, debe ser un string numérico.');
        }
    }

    if (!isUpdate || data.firstName !== undefined) {
        if (!data.firstName || typeof data.firstName !== 'string') {
            errors.push('firstName inválido.');
        }
    }

    if (!isUpdate || data.lastName !== undefined) {
        if (!data.lastName || typeof data.lastName !== 'string') {
            errors.push('lastName inválido.');
        }
    }

    if (!isUpdate || data.birthDate !== undefined) {
        if (!data.birthDate || isNaN(Date.parse(data.birthDate))) {
            errors.push('birthDate inválido, debe ser formato YYYY-MM-DD.');
        }
    }

    if (!isUpdate || data.gender !== undefined) {
        if (!data.gender || !['male', 'female', 'other'].includes(data.gender)) {
            errors.push('gender inválido, debe ser male, female o other.');
        }
    }

    if (!isUpdate || data.city !== undefined) {
        if (!data.city || typeof data.city !== 'string') {
            errors.push('city inválido.');
        }
    }

    return errors;
}

// TEST
app.get('/', (req, res) => res.send('Servidor funcionando ✅'));

// CREATE - Crear usuario
app.post('/users', async (req, res) => {
    try {
        const data = { ...req.body };
        const errors = validateUser(data);
        if (errors.length) return res.status(400).json({ errors });

        if (data.birthDate) data.birthDate = new Date(data.birthDate);

        const user = await prisma.user.create({ data });
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// READ - Listar todos los usuarios
app.get('/users', async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// READ - Obtener un usuario por id
app.get('/users/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

    try {
        const user = await prisma.user.findUnique({ where: { id } });
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// UPDATE - Actualizar usuario
app.put('/users/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

    try {
        const data = { ...req.body };
        const errors = validateUser(data, true);
        if (errors.length) return res.status(400).json({ errors });

        if (data.birthDate) data.birthDate = new Date(data.birthDate);

        const updated = await prisma.user.update({
            where: { id },
            data
        });

        res.json(updated);
    } catch (err) {
        console.error(err);
        if (err.code === 'P2025') return res.status(404).json({ error: 'Usuario no encontrado' });
        res.status(500).json({ error: err.message });
    }
});

// DELETE - Eliminar usuario
app.delete('/users/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

    try {
        await prisma.user.delete({ where: { id } });
        res.json({ message: 'Usuario eliminado ✅' });
    } catch (err) {
        console.error(err);
        if (err.code === 'P2025') return res.status(404).json({ error: 'Usuario no encontrado' });
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
