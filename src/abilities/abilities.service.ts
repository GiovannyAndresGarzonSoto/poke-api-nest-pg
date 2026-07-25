import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Ability } from './ability.entity'
import { CreateAbilityDto, UpdateAbilityDto } from './dto/ability.dto'

@Injectable()
export class AbilitiesService {
  constructor(
    @InjectRepository(Ability)
    private readonly abilityRepo: Repository<Ability>,
  ) {}

  async findAll(): Promise<Ability[]> {
    return this.abilityRepo.find({ order: { name: 'ASC' } })
  }

  async findOne(id: number): Promise<Ability> {
    const ability = await this.abilityRepo.findOneBy({ id })
    if (!ability) throw new NotFoundException(`Ability #${id} not found`)
    return ability
  }

  async create(dto: CreateAbilityDto): Promise<Ability> {
    const ability = this.abilityRepo.create(dto)
    return this.abilityRepo.save(ability)
  }

  async update(id: number, dto: UpdateAbilityDto): Promise<Ability> {
    const ability = await this.findOne(id)
    Object.assign(ability, dto)
    return this.abilityRepo.save(ability)
  }

  async remove(id: number): Promise<void> {
    const ability = await this.findOne(id)
    await this.abilityRepo.remove(ability)
  }
}
