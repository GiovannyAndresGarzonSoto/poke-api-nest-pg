import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm'

@Entity('groups')
export class Group {
  @PrimaryGeneratedColumn()
  id: number

  @Column({
    type: 'varchar',
    length: 50,
    enum: [
      'Campo',
      'Planta',
      'Bicho',
      'Dragon',
      'Ditto',
      'Agua 1',
      'Agua 2',
      'Agua 3',
      'Monstruo',
      'Volador',
      'Humanoide',
      'Hada',
      'Amorfo',
      'Mineral',
      'Desconocido',
    ],
  })
  name: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
