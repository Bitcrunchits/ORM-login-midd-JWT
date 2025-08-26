import joi from 'joi';
// este es DTO
// Esquema de validación para el registro de usuarios
export const createUser = joi.object({
    username: joi.string()
        .alphanum()
        .min(3)
        .max(30)
        .required()
        .messages({
            'string.empty': 'El nombre de usuario no puede estar vacío.',
            'string.alphanum': 'El nombre de usuario solo puede contener letras y números.',
            'string.min': 'El nombre de usuario debe tener al menos 3 caracteres.',
            'string.max': 'El nombre de usuario no puede exceder los 30 caracteres.',
            'any.required': 'El nombre de usuario es obligatorio.'
        }),
    
    password: joi.string()
        .min(6)
        .max(100)
        .required()
        .messages({
            'string.empty': 'La contraseña no puede estar vacía.',
            'string.min': 'La contraseña debe tener al menos 6 caracteres.',
            'any.required': 'La contraseña es obligatoria.'
        }),
});

// Esquema de validación para el inicio de sesión
export const loginUser = joi.object({
    username: joi.string().required().messages({
        'string.empty': 'El nombre de usuario no puede estar vacío.',
        'any.required': 'El nombre de usuario es obligatorio.'
    }),
    password: joi.string().required().messages({
        'string.empty': 'La contraseña no puede estar vacía.',
        'any.required': 'La contraseña es obligatoria.'
    })
});