import app from './app.js';
import AppDatasource from './providers/datasource.provider.js'
import pkg from 'signale';


const signale = pkg; // Si pkg es el objeto principal de signale

const main = () => {
    const logger = signale.scope('Main') //el metodo scope asigna el nombre Main a logger para saber de donde proviene el fallo 
    const port = app.get('port');

    AppDatasource.initialize()
    .then(() => logger.log('Connected to database')) //.thenes un metodo de AppDatasource cuando la promesa se cumple
    .catch((e) => logger.error(`Unable to connect to database, ${e}`));//.chat es un metodo en caso de errores.

    app.listen(port);

    logger.log(`Server running on port ${port}`)
};

main();
