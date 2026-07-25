import { IsString, IsNotEmpty, IsOptional } from 'class-validator'

export class CreateAbilityDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  description: string
}

export class UpdateAbilityDto {
  @IsString()
  @IsOptional()
  name?: string

  @IsString()
  @IsOptional()
  description?: string
}
