import { Strategy, ExtractJwt } from 'passport-jwt';
import passport from 'passport';
import { envs } from './envs.js';
import AppDatasource from '../providers/datasource.provider.js';

const repo = AppDatasource.getRepository('User');

const JWT_SECRET = envs.JWT_SECRET;

//!Estas son las opciones de CONFIGURACION del PASSPORT,
//  extrae un token del header automaticamente,

const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT_SECRET,
};

passport.use(
    new Strategy(opts, async (payload, done) => {
        try {
            //* (se obtiene los datos como req.user)
            //* Para ello se hace una consulta a la base de datos, para obtener la nfo del mismo y certificar que realmente existe.
            const user = await repo.findOne({ where: { id: payload.id } });

            if (!user) {
                // Si user no existe, devuelve false y passport interpreta que no hay usuarioa valido
                return done(null, false);
            }

            //Si todo esta ok, devolvemos la info
            return done(null, user);

        } catch (err) {
            return done(err, false);
        }
    })
);

export default passport;