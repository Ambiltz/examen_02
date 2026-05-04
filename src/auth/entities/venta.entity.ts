import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Factura } from './factura.entity';
import { Producto } from './producto.entity';

@Entity('ventas')
export class Venta {
  @ApiProperty({ example: 1, description: 'ID único de la venta' })
  @PrimaryGeneratedColumn()
  id_venta!: number;

  @ApiProperty({ example: 2, description: 'Cantidad de productos vendidos' })
  @Column({ type: 'int', nullable: false })
  cantidad!: number;

  // Relación Many-to-One: Muchas ventas pertenecen a una factura
  @ManyToOne(() => Factura, (factura) => factura.ventas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'id_factura' })
  @ApiProperty({ type: () => Factura })
  factura!: Factura;

  // Relación Many-to-One: Muchas ventas pertenecen a un producto
  @ManyToOne(() => Producto, (producto) => producto.ventas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'id_producto' })
  @ApiProperty({ type: () => Producto })
  producto!: Producto;
}