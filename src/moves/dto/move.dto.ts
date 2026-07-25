import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsPositive,
} from 'class-validator'

export class CreateMoveDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  description: string

  @IsNumber()
  @IsPositive()
  @IsOptional()
  power?: number

  @IsNumber()
  @IsPositive()
  @IsOptional()
  accuracy?: number

  @IsNumber()
  @IsNotEmpty()
  typeId: number

  @IsNumber()
  @IsNotEmpty()
  classId: number
}

export class UpdateMoveDto {
  @IsString()
  @IsOptional()
  name?: string

  @IsString()
  @IsOptional()
  description?: string

  @IsNumber()
  @IsOptional()
  power?: number

  @IsNumber()
  @IsOptional()
  accuracy?: number

  @IsNumber()
  @IsOptional()
  typeId?: number

  @IsNumber()
  @IsOptional()
  classId?: number
}
