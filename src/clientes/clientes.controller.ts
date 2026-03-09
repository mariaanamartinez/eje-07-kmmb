import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { Cliente } from './models/cliente';

@Controller('clientes')
export class ClientesController {
    constructor(private clienteService:ClientesService){
    
    }
    //para crear
    @Post()
    create(@Body() nuevoCliente:CreateClienteDto):Cliente{
        return this.clienteService.createCliente(nuevoCliente);
    }
    
    @Get()
    getAll():Cliente[]{
        return this.clienteService.getAllClientes();
    }
    
    @Get(':id')
    getOne(@Param('id') id:number):Cliente{
        return this.clienteService.getClienteById(id);
    }
    
    //nos permite actualizar 
    @Put(':id')
    update(@Param('id') id:number, @Body() clienteActualizado:CreateClienteDto):Cliente{
        return this.clienteService.updateCliente(id, clienteActualizado);
    }
    
    //nos permite eliminar
    @Delete(':id')
    delete(@Param('id') id:number):void{
        this.clienteService.deleteCliente(id);
    }
}
