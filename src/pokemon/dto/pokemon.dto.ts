import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsPositive,
  IsUrl,
} from 'class-validator'

export class CreatePokemonDto {
  @IsNumber()
  @IsNotEmpty()
  number: number

  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  description: string

  @IsNumber()
  @IsPositive()
  weight: number

  @IsNumber()
  @IsPositive()
  height: number

  @IsNumber()
  hp: number

  @IsNumber()
  attack: number

  @IsNumber()
  defense: number

  @IsNumber()
  spAttack: number

  @IsNumber()
  spDefense: number

  @IsNumber()
  speed: number

  @IsString()
  @IsNotEmpty()
  gen: string

  @IsNumber()
  type1Id: number

  @IsNumber()
  @IsOptional()
  type2Id?: number

  @IsNumber()
  group1Id: number

  @IsNumber()
  @IsOptional()
  group2Id?: number

  @IsNumber()
  ability1Id: number

  @IsNumber()
  @IsOptional()
  ability2Id?: number

  @IsNumber()
  @IsOptional()
  ability3Id?: number
}

export class UpdatePokemonDto {
  @IsNumber()
  @IsOptional()
  number?: number

  @IsString()
  @IsOptional()
  name?: string

  @IsString()
  @IsOptional()
  description?: string

  @IsNumber()
  @IsOptional()
  weight?: number

  @IsNumber()
  @IsOptional()
  height?: number

  @IsNumber()
  @IsOptional()
  hp?: number

  @IsNumber()
  @IsOptional()
  attack?: number

  @IsNumber()
  @IsOptional()
  defense?: number

  @IsNumber()
  @IsOptional()
  spAttack?: number

  @IsNumber()
  @IsOptional()
  spDefense?: number

  @IsNumber()
  @IsOptional()
  speed?: number

  @IsString()
  @IsOptional()
  gen?: string

  @IsNumber()
  @IsOptional()
  type1Id?: number

  @IsNumber()
  @IsOptional()
  type2Id?: number

  @IsNumber()
  @IsOptional()
  group1Id?: number

  @IsNumber()
  @IsOptional()
  group2Id?: number

  @IsNumber()
  @IsOptional()
  ability1Id?: number

  @IsNumber()
  @IsOptional()
  ability2Id?: number

  @IsNumber()
  @IsOptional()
  ability3Id?: number
}
