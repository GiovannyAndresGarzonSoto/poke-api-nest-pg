import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Group } from './group.entity'
import { CreateGroupDto, UpdateGroupDto } from './dto/group.dto'

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private readonly groupRepo: Repository<Group>,
  ) {}

  async findAll(): Promise<Group[]> {
    return this.groupRepo.find({ order: { name: 'ASC' } })
  }

  async findOne(id: number): Promise<Group> {
    const group = await this.groupRepo.findOneBy({ id })
    if (!group) throw new NotFoundException(`Group #${id} not found`)
    return group
  }

  async create(dto: CreateGroupDto): Promise<Group> {
    const group = this.groupRepo.create(dto)
    return this.groupRepo.save(group)
  }

  async update(id: number, dto: UpdateGroupDto): Promise<Group> {
    const group = await this.findOne(id)
    Object.assign(group, dto)
    return this.groupRepo.save(group)
  }

  async remove(id: number): Promise<void> {
    const group = await this.findOne(id)
    await this.groupRepo.remove(group)
  }
}
