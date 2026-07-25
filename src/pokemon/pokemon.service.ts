import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Pokemon } from './pokemon.entity'
import { CreatePokemonDto, UpdatePokemonDto } from './dto/pokemon.dto'

@Injectable()
export class PokemonService {
  constructor(
    @InjectRepository(Pokemon)
    private readonly pokemonRepo: Repository<Pokemon>,
  ) {}

  private readonly relations = {
    type1: true,
    type2: true,
    group1: true,
    group2: true,
    ability1: true,
    ability2: true,
    ability3: true,
  }

  async findAll(): Promise<Pokemon[]> {
    return this.pokemonRepo.find({
      relations: this.relations,
      order: { name: 'ASC' },
    })
  }

  async findOne(id: number): Promise<Pokemon> {
    const pkmn = await this.pokemonRepo.findOne({
      where: { id },
      relations: this.relations,
    })
    if (!pkmn) throw new NotFoundException(`Pokemon #${id} not found`)
    return pkmn
  }

  async create(
    dto: CreatePokemonDto,
    imageUrl: string,
    publicId: string,
  ): Promise<Pokemon> {
    const pkmn = this.pokemonRepo.create({
      number: dto.number,
      name: dto.name,
      description: dto.description,
      weight: dto.weight,
      height: dto.height,
      hp: dto.hp,
      attack: dto.attack,
      defense: dto.defense,
      spAttack: dto.spAttack,
      spDefense: dto.spDefense,
      speed: dto.speed,
      gen: dto.gen,
      imageUrl,
      publicId,
      type1: { id: dto.type1Id },
      type2: dto.type2Id ? { id: dto.type2Id } : null,
      group1: { id: dto.group1Id },
      group2: dto.group2Id ? { id: dto.group2Id } : null,
      ability1: { id: dto.ability1Id },
      ability2: dto.ability2Id ? { id: dto.ability2Id } : null,
      ability3: dto.ability3Id ? { id: dto.ability3Id } : null,
    })
    return this.pokemonRepo.save(pkmn)
  }

  async update(id: number, dto: UpdatePokemonDto): Promise<Pokemon> {
    const pkmn = await this.findOne(id)
    if (dto.type1Id) pkmn.type1 = { id: dto.type1Id } as any
    if (dto.type2Id !== undefined)
      pkmn.type2 = dto.type2Id ? ({ id: dto.type2Id } as any) : null
    if (dto.group1Id) pkmn.group1 = { id: dto.group1Id } as any
    if (dto.group2Id !== undefined)
      pkmn.group2 = dto.group2Id ? ({ id: dto.group2Id } as any) : null
    if (dto.ability1Id) pkmn.ability1 = { id: dto.ability1Id } as any
    if (dto.ability2Id !== undefined)
      pkmn.ability2 = dto.ability2Id ? ({ id: dto.ability2Id } as any) : null
    if (dto.ability3Id !== undefined)
      pkmn.ability3 = dto.ability3Id ? ({ id: dto.ability3Id } as any) : null
    Object.assign(pkmn, {
      number: dto.number ?? pkmn.number,
      name: dto.name ?? pkmn.name,
      description: dto.description ?? pkmn.description,
      weight: dto.weight ?? pkmn.weight,
      height: dto.height ?? pkmn.height,
      hp: dto.hp ?? pkmn.hp,
      attack: dto.attack ?? pkmn.attack,
      defense: dto.defense ?? pkmn.defense,
      spAttack: dto.spAttack ?? pkmn.spAttack,
      spDefense: dto.spDefense ?? pkmn.spDefense,
      speed: dto.speed ?? pkmn.speed,
      gen: dto.gen ?? pkmn.gen,
    })
    return this.pokemonRepo.save(pkmn)
  }

  async remove(id: number): Promise<void> {
    const pkmn = await this.findOne(id)
    await this.pokemonRepo.remove(pkmn)
  }
}
