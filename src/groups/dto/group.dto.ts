import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator'

const VALID_GROUPS = [
  'Campo',
  'Planta',
  'Bicho',
  'Dragon',
  'Ditto',
  'Agua 1',
  'Agua 2',
  'Agua 3',
  'Monstruo',
  'Volador',
  'Humanoide',
  'Hada',
  'Amorfo',
  'Mineral',
  'Desconocido',
] as const

export class CreateGroupDto {
  @IsEnum(VALID_GROUPS, { message: '{value} no es un Grupo Huevo válido' })
  @IsNotEmpty()
  name: string
}

export class UpdateGroupDto {
  @IsEnum(VALID_GROUPS, { message: '{value} no es un Grupo Huevo válido' })
  @IsOptional()
  name?: string
}
