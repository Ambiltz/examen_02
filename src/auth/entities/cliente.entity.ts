import { ApiProperty } from "@nestjs/swagger";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Factura } from './factura.entity';
@Entity('clientes')
export class Cliente {
  @ApiProperty({ example: 1, description: 'ID único del cliente' })
  @PrimaryGeneratedColumn()
  id_cliente!: number;

  @ApiProperty()
  @Column({ type: 'varchar', length: 100, nullable: false })
  nombre!: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 150, nullable: true })
  direccion!: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono!: string;

  // Relación One-to-Many: Un cliente tiene muchas facturas
  @OneToMany(() => Factura, (factura) => factura.cliente)
  facturas!: Factura[];
}