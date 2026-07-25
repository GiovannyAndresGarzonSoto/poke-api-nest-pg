import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm'
import { Type } from '../types/type.entity'
import { Class } from '../classes/class.entity'

@Entity('moves')
export class Move {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'varchar', length: 100 })
  name: string

  @Column({ type: 'text' })
  description: string

  @Column({ type: 'int', nullable: true })
  power: number | null

  @Column({ type: 'int', nullable: true })
  accuracy: number | null

  @ManyToOne(() => Type)
  @JoinColumn({ name: 'typeId' })
  type: Type

  @ManyToOne(() => Class)
  @JoinColumn({ name: 'classId' })
  class: Class

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
