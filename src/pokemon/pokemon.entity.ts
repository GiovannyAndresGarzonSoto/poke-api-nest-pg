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
import { Group } from '../groups/group.entity'
import { Ability } from '../abilities/ability.entity'

@Entity('pokemon')
export class Pokemon {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'int' })
  number: number

  @Column({ type: 'varchar', length: 100 })
  name: string

  @Column({ type: 'text' })
  description: string

  @Column({ type: 'decimal', precision: 6, scale: 2 })
  weight: number

  @Column({ type: 'decimal', precision: 6, scale: 2 })
  height: number

  @Column({ type: 'int' })
  hp: number

  @Column({ type: 'int' })
  attack: number

  @Column({ type: 'int' })
  defense: number

  @Column({ type: 'int' })
  spAttack: number

  @Column({ type: 'int' })
  spDefense: number

  @Column({ type: 'int' })
  speed: number

  @Column({ type: 'varchar' })
  imageUrl: string

  @Column({ type: 'varchar' })
  publicId: string

  @Column({ type: 'varchar', length: 10 })
  gen: string

  // --- Relations ---

  @ManyToOne(() => Type)
  @JoinColumn({ name: 'type1Id' })
  type1: Type

  @ManyToOne(() => Type, { nullable: true })
  @JoinColumn({ name: 'type2Id' })
  type2: Type | null

  @ManyToOne(() => Group)
  @JoinColumn({ name: 'group1Id' })
  group1: Group

  @ManyToOne(() => Group, { nullable: true })
  @JoinColumn({ name: 'group2Id' })
  group2: Group | null

  @ManyToOne(() => Ability)
  @JoinColumn({ name: 'ability1Id' })
  ability1: Ability

  @ManyToOne(() => Ability, { nullable: true })
  @JoinColumn({ name: 'ability2Id' })
  ability2: Ability | null

  @ManyToOne(() => Ability, { nullable: true })
  @JoinColumn({ name: 'ability3Id' })
  ability3: Ability | null

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
