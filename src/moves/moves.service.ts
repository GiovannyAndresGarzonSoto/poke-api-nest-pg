import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Move } from './move.entity'
import { CreateMoveDto, UpdateMoveDto } from './dto/move.dto'

@Injectable()
export class MovesService {
  constructor(
    @InjectRepository(Move)
    private readonly moveRepo: Repository<Move>,
  ) {}

  private readonly relations = { type: true, class: true }

  async findAll(): Promise<Move[]> {
    return this.moveRepo.find({
      relations: this.relations,
      order: { name: 'ASC' },
    })
  }

  async findOne(id: number): Promise<Move> {
    const move = await this.moveRepo.findOne({
      where: { id },
      relations: this.relations,
    })
    if (!move) throw new NotFoundException(`Move #${id} not found`)
    return move
  }

  async create(dto: CreateMoveDto): Promise<Move> {
    const move = this.moveRepo.create({
      name: dto.name,
      description: dto.description,
      power: dto.power,
      accuracy: dto.accuracy,
      type: { id: dto.typeId },
      class: { id: dto.classId },
    })
    return this.moveRepo.save(move)
  }

  async update(id: number, dto: UpdateMoveDto): Promise<Move> {
    const move = await this.findOne(id)
    if (dto.typeId) move.type = { id: dto.typeId } as any
    if (dto.classId) move.class = { id: dto.classId } as any
    Object.assign(move, {
      name: dto.name ?? move.name,
      description: dto.description ?? move.description,
      power: dto.power ?? move.power,
      accuracy: dto.accuracy ?? move.accuracy,
    })
    return this.moveRepo.save(move)
  }

  async remove(id: number): Promise<void> {
    const move = await this.findOne(id)
    await this.moveRepo.remove(move)
  }
}
