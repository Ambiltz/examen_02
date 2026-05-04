import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Producto } from './producto.entity';

@Entity('categorias')
export class Categoria {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id_categoria!: number;

  @ApiProperty()
  @Column({ type: 'varchar', length: 100, nullable: false })
  descripcion!: string;

  // Relación One-to-Many: Una categoría tiene muchos productos
  @OneToMany(() => Producto, (producto) => producto.categoria)
  productos!: Producto[];
}