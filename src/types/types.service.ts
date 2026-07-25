import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Type } from './type.entity'
import { CreateTypeDto, UpdateTypeDto } from './dto/type.dto'

@Injectable()
export class TypesService {
  constructor(
    @InjectRepository(Type)
    private readonly typeRepo: Repository<Type>,
  ) {}

  async findAll(): Promise<Type[]> {
    return this.typeRepo.find({ order: { name: 'ASC' } })
  }

  async findOne(id: number): Promise<Type> {
    const type = await this.typeRepo.findOneBy({ id })
    if (!type) throw new NotFoundException(`Type #${id} not found`)
    return type
  }

  async create(
    dto: CreateTypeDto,
    imageUrl: string,
    publicId: string,
  ): Promise<Type> {
    const type = this.typeRepo.create({ ...dto, imageUrl, publicId })
    return this.typeRepo.save(type)
  }

  async update(id: number, dto: UpdateTypeDto): Promise<Type> {
    const type = await this.findOne(id)
    Object.assign(type, dto)
    return this.typeRepo.save(type)
  }

  async remove(id: number): Promise<void> {
    const type = await this.findOne(id)
    await this.typeRepo.remove(type)
  }
}
