import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './auth/entities/cliente.entity';
import { Factura } from './auth/entities/factura.entity';
import { Venta } from './auth/entities/venta.entity';
import { Producto } from './auth/entities/producto.entity';
import { Categoria } from './auth/entities/categoria.entity';
import { Proveedor } from './auth/entities/proveedor.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ,
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [Cliente, Factura, Venta, Producto, Categoria, Proveedor],
      ssl: {
        rejectUnauthorized: false,
      },
      autoLoadEntities: true,
      synchronize: false,
    }),
    AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
