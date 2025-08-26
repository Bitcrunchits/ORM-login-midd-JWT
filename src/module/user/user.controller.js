import { request, response } from "express";
import * as cryptoHash from 'bcrypt';
import jwt from 'jsonwebtoken'; // le quitamos el *AS porque causaba error en metodo sing.
import Appdatasource from '../../providers/datasource.provider.js';
import { userEntity } from './entity/user.entity.js';
import { envs } from "../../configuration/envs.js";


const repo = Appdatasource.getRepository(userEntity);

//! BLOQUE REGISTRO
// Se encarga de capturar los datos y registrar un nuevo usuario
export const register = async (req = request, res = response) => {
    const { username, password } = req.body;

    try {

        const existingUser = await repo.findOne({ where: { username } });
        if (existingUser) {
            return res.status(409).json({ message: 'El nombre de usuario ya está registrado.' });
        }

        // 2. Encriptamos la contraseña
        const hashPassword = await cryptoHash.hash(password, 12);

        // 3. Creamos y guardamos el nuevo usuario
        const newUser = repo.create({ username, password: hashPassword });
        await repo.save(newUser);

        res.status(201).json({ message: 'Usuario registrado exitosamente', user: { username: newUser.username } });
    }
    catch (error) {
        console.error('Error en el registro:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
};



//! BLOQUE LOGIN
// Su objetivo principal es autenticar a un usuario y generar un token JWT
export const login = async (req = request, res = response) => {
    const { username, password } = req.body;

    try {
        const user = await repo.findOne({ where: { username } });

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        // 1. Comparamos la contraseña encriptada
        const isPasswordValid = await cryptoHash.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Contraseña incorrecta' });
        }

        // 2. Si las contraseñas coinciden, generamos el token JWT
        const payload = { id: user.id, username: user.username };
        const token = jwt.sign(
            payload,
            envs.JWT_SECRET,
            { expiresIn: '1h' }
        );

        console.log('JWT generado:', token);

        //  3. Enviamos la respuesta con el token
        res.status(200).json({
            message: 'Inicio de sesión exitoso',
            token: token,
            user: { username: user.username }
        });

    } catch (error) {
        console.error('Error en el login:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
};

export const findAll = async (req = request, res = response) => {
    const users = await repo.find();

    // Perouna buena estrategia es poder obtener el USUARIO que realizo la consulta, digamos
    // que queremos guardan en algun registro de logs quienes hacen muy seguido la consulta,
    //para ello vemos el (req,user)

    console.log(req.user)

    res.status(200).json({ ok: true, message: 'Approved', data: users })
};

export const userController = { register, login, findAll };