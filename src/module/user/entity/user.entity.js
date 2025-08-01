import { EntitySchema } from "typeorm";

export const userEntity = new EntitySchema({
    name: 'User',//nombre para reconocerlo dentro del codigo
    tableName: 'users', //nombre de tabla
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true,
        },
        username: {
            type: 'varchar',
            nullable: false,
        },
        password: {
            type: 'varchar',
            nullable: false,
        },
    },
});