import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Producto } from './producto.entity';

@Entity('proveedores')
export class Proveedor {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id_proveedor!: number;

  @ApiProperty()
  @Column({ type: 'varchar', length: 100, nullable: false })
  nombre!: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono!: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 100, nullable: true })
  email!: string;

  // Relación One-to-Many: Un proveedor tiene muchos productos
  @OneToMany(() => Producto, (producto) => producto.proveedor)
  productos!: Producto[];
}