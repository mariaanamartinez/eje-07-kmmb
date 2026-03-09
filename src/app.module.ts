import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriasModule } from './categorias/categorias.module';
import { ClientesModule } from './clientes/clientes.module';
import { ProductoModule } from './producto/producto.module';

@Module({
  imports: [CategoriasModule, ClientesModule, ProductoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
