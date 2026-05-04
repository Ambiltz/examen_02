import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Cliente } from './cliente.entity';
import { Venta } from './venta.entity';

@Entity('facturas')
export class Factura {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id_factura!: number;

  @ApiProperty()
  @Column({ type: 'date', nullable: false })
  fecha!: Date;

  // Relación Many-to-One: Muchas facturas pertenecen a un cliente
  @ManyToOne(() => Cliente, (cliente) => cliente.facturas, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'id_cliente' })
  @ApiProperty({ type: () => Cliente })
  cliente!: Cliente;

  // Relación One-to-Many: Una factura tiene muchas ventas
  @OneToMany(() => Venta, (venta) => venta.factura)
  ventas!: Venta[];
}