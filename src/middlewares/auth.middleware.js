import passport from "passport";

function authMiddleware(req, res, next) {
    //colcamos la strategia que va a usar passport
    return passport.authenticate('jwt', { session: false }, (err, user) => {
        if (err || !user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.user = user; //guardamos el sususario en el request de la peticion
        next();

    })(req, res, next);
}

export default authMiddleware;