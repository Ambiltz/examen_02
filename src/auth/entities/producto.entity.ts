import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Categoria } from './categoria.entity';
import { Proveedor } from './proveedor.entity';
import { Venta } from './venta.entity';

@Entity('productos')
export class Producto {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id_producto!: number;

  @ApiProperty()
  @Column({ type: 'varchar', length: 150, nullable: false })
  descripcion!: string;

  @ApiProperty()
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  precio!: number;

  // Relación Many-to-One: Muchos productos pertenecen a una categoría
  @ManyToOne(() => Categoria, (categoria) => categoria.productos, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @ApiProperty({ type: () => Categoria })
  categoria!: Categoria;

  // Relación Many-to-One: Muchos productos pertenecen a un proveedor
  @ManyToOne(() => Proveedor, (proveedor) => proveedor.productos, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @ApiProperty({ type: () => Proveedor })
  proveedor!: Proveedor;

  // Relación One-to-Many: Un producto tiene muchas ventas
  @OneToMany(() => Venta, (venta) => venta.producto)
  ventas!: Venta[];
}