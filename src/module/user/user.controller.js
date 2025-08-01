import { request, response } from "express";
import * as cryptoHash from 'bcrypt';
import Appdatasource from '../../providers/datasource.provider.js';
import { userEntity } from './entity/user.entity.js';


const repo = Appdatasource.getRepository('User'); //esto me da las herramientas para poder hacer los CRUD con typeORM a la table !!!User

// aca se capturan los datos enviados por el usuario y se guardan en la constante username y password, luego la const cryptoHash realiza el encriptacion de los datos guardandolos en la const hashPassword.
const register = (req = request, res = response) => {
    const { username, password } = req.body;

    const hashPassword = cryptoHash.hash(password, 12); // el 12 es el numero de veces que se haseah la pass. mientras mas alto el numero mas lento y mas recursos del servidor.

};
//!BLOQUE LOGIN
//Su objetivo principal es autenticar a un usuario que intenta iniciar sesión.
const login = async (req = request, res = response) => {
    const { username, password } = req.body;
    const user = await repo.findOne({ where: { username } });

//i user no esta devuelve 404 y return detiene la ejecucion inmediatamente.
    if (!user) {
        res.status(404).json('User not found');
        return;
    }
    //Aca comparamos la contraseña no hasheada con la que esta almacenada en la DB
    const  isPassword = cryptoHash.compare(password);

    if (!isPassword) {
        res.status(401).json ('wrong password');
    }
};

