import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm'

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string

  @Column({ type: 'varchar', length: 200, unique: true })
  email: string

  @Column({ type: 'varchar', select: false })
  password: string

  @Column({ type: 'boolean', default: false })
  google: boolean

  @Column({ type: 'varchar', length: 20, default: 'USER' })
  role: string

  @Column({ type: 'boolean', default: false })
  active: boolean

  @Column({ type: 'boolean', default: true })
  status: boolean

  @Column({ type: 'varchar', default: '' })
  resetLink: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
