const db = require('../models');

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database berhasil terkoneksi');

        await db.sequelize.sync({ alter: true });
        console.log('database berhasil tersinkron');

    }
    catch (err) {
        console.error('koneksi database gagal: ', err.message);
        process.exit(1);
    }
}

module.exports = connectDatabase;
