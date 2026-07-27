const db = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const User = db.User;


async function register(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "Email dan password wajib diisi"
            })
        }
        const existingUser = await User.findOne({
            where: { email }
        });
        if (existingUser) {
            return res.status(400).json({
                message: 'user dengan email ini sudah terdaftar'

            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            email,
            password: hashedPassword
        });
        res.status(201).json({
            message: 'User berhasil terdaftar',
            user: { id: user.id, 
                email: user.email }
        });
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if ( !email || !password ) {
            return res.status(400).json({
                message: "Email dan password wajib di isi."
            });
        }

        const user = await User.findOne({
            where: { email}
        });

        if (!user) { 
            return res.status(401).json({
                message: 'email atau password salah'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) { 
            return res.status(401).json({
                message: 'email atau password salah'
            });
        }
        
    }
}

async function createKomik(req, res) {
    const { title, description, author } = req.body;
    try {
        const newKomik = await db.Komik.create({ title, description, author });
        res.status(201).json(newKomik);

    } catch (err) {
        console.error('Error bikin komik nya', err.message);
        res.status(500).json({ error: 'Gagal bikin komik nya' });
    }
}

async function updateKomik(req, res) {
    const { id } = req.params;
    const { title, description, author } = req.body;
    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: 'Komik tidak ketemu' });
        }
        komik.title = title;
        komik.description = description;
        komik.author = author;
        await komik.save();
        res.status(200).json(komik);

    }
    catch (err) {
        console.error('Error update buku nya', err.message);
        res.status(500).json({ error: 'Gagal update bukuuuu' });
    }
}

async function deleteKomik(req, res) {
    const { id } = req.params;
    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: 'Komik ga di temuin' });
        }
        await komik.destroy();
        res.status(200).json({ message: 'Komik bisa di delete' });
    }
    catch (err) {
        console.error('Error, gabisa di delete:', err.message);
        res.status(500).json({ error: 'gagal gabisa pokoknya' });
    }
}

module.exports = {
    getAllKomik,
    getKomikById,
    createKomik,
    updateKomik,
    deleteKomik
};
