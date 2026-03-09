import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { Producto } from './models/producto';

@Controller('producto')
export class ProductoController {

    constructor(private productoService:ProductoService){
    
        }
    //para crear
    @Post()
    create(@Body() nuevoProducto:CreateProductoDto):Producto{
        return this.productoService.createProducto(nuevoProducto);
    }
    
    
    @Get()
    getAll():Producto[]{
        return this.productoService.getAllProductos();
    }
    
    @Get(':id')
    getOne(@Param('id') id:number):Producto{
        return this.productoService.getProductoById(id);
    }
    
    //nos permite actualizar 
    @Put(':id')
    update(@Param('id') id:number, @Body() productoActualizado:CreateProductoDto):Producto{
        return this.productoService.updateProducto(id, productoActualizado);
    }
    
    //nos permite eliminar
    @Delete(':id')
    delete(@Param('id') id:number):void{
        this.productoService.deleteProducto(id);
    }
}
