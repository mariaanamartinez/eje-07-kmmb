import { Injectable } from '@nestjs/common';
import { Producto } from './models/producto';
import { CreateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductoService {
    private productos: Producto[]=[];
    private idContador:number=1;
        
        
    createProducto(nuevoProducto:CreateProductoDto):Producto{
        const producto:Producto={
            id:this.idContador,
            nombre:nuevoProducto.nombre,
            cate:nuevoProducto.cate
        }
    
        this.productos.push(producto);
        this.idContador+=1;
        return producto;
    
    }
    
    getAllProductos():Producto[]{
        return this.productos;
    }
    

    getProductoById(id:number):Producto{
            
        return this.productos.find((producto)=>producto.id==id)!;
    
    }
    
        
    updateProducto(id: number, producto:CreateProductoDto):Producto{
        const productoUpdate = this.getProductoById(id);
        if(productoUpdate){
            productoUpdate.nombre=producto.nombre;
            productoUpdate.cate=producto.cate;
        }
    
        return productoUpdate;
    
    }
    
    deleteProducto(id:number):void{
        this.productos = this.productos.filter((producto)=>producto.id!=id);
            
    }

}
