import { request, response } from "express";
import * as cryptoHash from 'bcrypt';
import Appdatasource from '../../providers/datasource.provider.js';
import { userEntity } from './entity/user.entity.js';


const repo = Appdatasource.getRepository('User'); //esto me da las herramientas para poder hacer los CRUD con typeORM a la table !!!User

// aca se capturan los datos enviados por el usuario y se guardan en la constante username y password, luego la const cryptoHash realiza el encriptacion de los datos guardandolos en la const hashPassword.
export const register = async (req = request, res = response) => {
    const { username, password } = req.body;

    try {
        const hashPassword = await cryptoHash.hash(password, 12); // el 12 es el numero de veces que se haseah la pass. mientras mas alto el numero mas lento y mas recursos del servidor.
        const newUser = repo.create({ username, password: hashPassword });
        await repo.save(newUser);

        res.status(201).json({ message: 'User registered successfully', user: { username: newUser.username } });
    }
    catch (error) {
        // Manejo básico de errores, en un proyecto real sería más detallado
        console.error('Error in registration:', error);
        res.status(500).json({ message: 'Internal server error' });
    }



};
//!BLOQUE LOGIN
//Su objetivo principal es autenticar a un usuario que intenta iniciar sesión.
export const login = async (req = request, res = response) => {
    const { username, password } = req.body;

    try {
        const user = await repo.findOne({ where: { username } });

        if (!user) {
            res.status(404).json('User not found');
            return;
        }

        //! 1. Comparamos la contraseña de forma asíncrona y esperamos
        const isPasswordValid = await cryptoHash.compare(password, user.password); // ¡Le pasamos los dos argumentos!

        if (!isPasswordValid) {
            res.status(401).json('wrong password');
            return; // ¡Importante! esto return Detiene la ejecución
        }

        // 2. Si las contraseñas coinciden, enviamos una respuesta de éxito
        res.status(200).json({ message: 'Login successful', user: { username: user.username } });

    } catch (error) {
        console.error('Error in login:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};


