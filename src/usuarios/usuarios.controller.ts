import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('usuarios')
export class UsuariosController {
    //GET, POST, PUT, DELETE
    /* 
        http://localhost:3000/usuarios
    */
   //GET - El listado de todos los usuarios

   @Get()
    findAll(){
        return [
            {id:1,nombre:'jose',email:'jose@gmail.com'},
            {id:2,nombre:'raul',email:'raul@gmail.com'}
        ];
    }

    //GET un usuarios id enlace/1
    @Get(':id')
    findById(@Param('id') id:string){
        return { id }
    }

    //localhost:3000/usuarios
    @Post()
    create(@Body() usuario:{}){
        return usuario;
    }

    //localhost:3000/usuarios/3
    @Put(':id')
    update(@Param('id') id:string, @Body() updateUsuario:{}){
        return updateUsuario;
    }

    //localhost:3000/usuarios/2
    @Delete(':id')
    delete(@Param('id') id:string){
        return {id};
    }


}
