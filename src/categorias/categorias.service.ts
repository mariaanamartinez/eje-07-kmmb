import { Injectable } from '@nestjs/common';
import { Categoria } from './models/categoria';
import { CreateCategoriaDto } from './dto/create-categoria.dto';

@Injectable()
export class CategoriasService {
    private categorias: Categoria[]=[];
    private idContador:number=1;
    
    //metodo para crear categorias
    createCategoria(nuevaCategoria:CreateCategoriaDto):Categoria{
        //creamos la categoria
        const categoria:Categoria={
            id:this.idContador,
            nombre:nuevaCategoria.nombre,
            description:nuevaCategoria.descripcion
        }

        this.categorias.push(categoria);
        this.idContador+=1;
        return categoria;

    }

    //metodo para obtener categorias
    getAllCategorias():Categoria[]{
        return this.categorias;
    }

    //metodo que nos regrese una categoria
    getCategoriaById(id:number):Categoria{
        
        return this.categorias.find((categoria)=>categoria.id==id)!;

    }

    //metodo para actualizar una categoria
    updateCategoria(id: number, categoria:CreateCategoriaDto):Categoria{
        const categoriaUpdate = this.getCategoriaById(id);
        if(categoriaUpdate){
            categoriaUpdate.nombre=categoria.nombre;
            categoriaUpdate.description=categoria.descripcion;
        }

        return categoriaUpdate;

    }

    //metodo para eliminar una categoria
    deleteCategoria(id:number):void{
        this.categorias = this.categorias.filter((categoria)=>categoria.id!=id);
        
    }
}
