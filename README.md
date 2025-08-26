# tercerProyectoConMysql
---

## 🚀 Cómo funciona este proyecto

Este proyecto es una aplicación web construida con **Node.js** y el framework **Express**, siguiendo una arquitectura de API REST. Utiliza varias tecnologías y bibliotecas clave para su funcionamiento:

### Base de datos y ORM

* **TypeORM:** Se utiliza como **ORM (Object-Relational Mapper)** para gestionar la interacción con la base de datos. Esto nos permite trabajar con la base de datos MySQL usando objetos de JavaScript/TypeScript, lo que simplifica la creación de consultas, la manipulación de datos y la gestión del esquema de la base de datos.
* **MySQL2:** Es el driver que conecta TypeORM con la base de datos **MySQL**.

### Seguridad y autenticación

* **Bcrypt:** Se utiliza para **hashear las contraseñas** de manera segura antes de guardarlas en la base de datos. Esto protege la información de los usuarios.
* **Joi:** Una biblioteca de validación de esquemas que asegura que los datos de entrada, como los de registro o inicio de sesión, cumplan con un formato específico, mejorando la **seguridad y la integridad de los datos**.

### Gestión de variables de entorno

* **Dotenv:** Esta dependencia permite cargar las **variables de entorno** desde un archivo `.env` en la raíz del proyecto. Esto es crucial para mantener la configuración sensible (como credenciales de la base de datos o claves secretas) fuera del código fuente, lo que es una práctica de seguridad fundamental.

### Registro y control de errores

* **Signale:** Una herramienta de registro (`logger`) que proporciona una salida de consola más limpia y visual, lo que facilita el **seguimiento del estado del servidor** y la depuración de errores durante el desarrollo.

En resumen, este proyecto está diseñado para ser robusto y seguro, utilizando TypeORM para una gestión eficiente de la base de datos y Express para manejar las rutas y peticiones, todo con una capa de seguridad y registro para un desarrollo más ágil y controlado.

* Se inicia con: "npm start" o " npm run dev" en modo desarrollador para usar nodemon.

### Testeo en thunder Client

Para testear y probar desde TC, debemos acceder a los siguientes endpoints: 
POST localhost:3000/api/users/login
POST localhost:3000/api/users/register

**mediante un body con el siguiente json content:**
{
    "username": "Mi_nombre_usuario",
    "password": "mi_contraseña2_segura"
};


**Integracion de JWT validación de TOKEN**

// Rutas distintas para cada acción
userRouter.post('/register', validate(createUser), register);
userRouter.post('/login', validate (loginUser), login);
userRouter.get('/users', authMiddleware, findAll);
 
Vemos que se agrega al endpoints el authMiddleware, es quienhace la validacion del token para 
traer la infomracion del GET desde DB.
Debemos usar la ruta GET  userRouter.get('/users', authMiddleware, findAll);
para poder probar el validador de tokens del archivo auth.middleware.js 