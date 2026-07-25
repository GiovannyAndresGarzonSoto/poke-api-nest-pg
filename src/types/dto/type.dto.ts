import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsUrl,
} from 'class-validator'

export class CreateTypeDto {
  @IsString()
  @IsNotEmpty()
  name: string
}

export class UpdateTypeDto {
  @IsString()
  @IsOptional()
  name?: string

  @IsUrl()
  @IsOptional()
  imageUrl?: string
}
