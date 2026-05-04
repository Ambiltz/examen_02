import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { Cliente } from './entities/cliente.entity';
import { Factura } from './entities/factura.entity';
import { Venta } from './entities/venta.entity';
import { Producto } from './entities/producto.entity';
import { Categoria } from './entities/categoria.entity';
import { Proveedor } from './entities/proveedor.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User, 
      Cliente, 
      Factura, 
      Venta, 
      Producto, 
      Categoria, 
      Proveedor
    ]), 
    JwtModule.register({
      global: true,
      secret: 'Mi frase secreta para generar el token',
      signOptions: { expiresIn: '1800s' },
    }),
    TypeOrmModule.forFeature([User])
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
