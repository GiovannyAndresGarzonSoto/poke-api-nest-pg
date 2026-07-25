import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Class } from './class.entity'
import { CreateClassDto, UpdateClassDto } from './dto/class.dto'

@Injectable()
export class ClassesService {
  constructor(
    @InjectRepository(Class)
    private readonly classRepo: Repository<Class>,
  ) {}

  async findAll(): Promise<Class[]> {
    return this.classRepo.find({ order: { name: 'ASC' } })
  }

  async findOne(id: number): Promise<Class> {
    const cls = await this.classRepo.findOneBy({ id })
    if (!cls) throw new NotFoundException(`Class #${id} not found`)
    return cls
  }

  async create(
    dto: CreateClassDto,
    imageUrl: string,
    publicId: string,
  ): Promise<Class> {
    const cls = this.classRepo.create({ ...dto, imageUrl, publicId })
    return this.classRepo.save(cls)
  }

  async update(id: number, dto: UpdateClassDto): Promise<Class> {
    const cls = await this.findOne(id)
    Object.assign(cls, dto)
    return this.classRepo.save(cls)
  }

  async remove(id: number): Promise<void> {
    const cls = await this.findOne(id)
    await this.classRepo.remove(cls)
  }
}
