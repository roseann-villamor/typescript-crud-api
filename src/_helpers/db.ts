import config from '../../config.json';
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';
import { User } from '../users/user.model';

export const db = {
    User: initUser()
};

async function initUser() {
    const { host, port, user, password, database } = config.database;
    const connection = await mysql.createConnection({ host, port, user, password });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);

    const sequelize = new Sequelize(database, user, password, { dialect: 'mysql' });

    const UserModel = User(sequelize);
    
    await sequelize.sync({ alter: true });

    return UserModel;
}

	await Sequelize.sync({ alter: true });

	console.log('Database initialized and models synced');
}