import { IsString, IsNotEmpty, IsOptional, IsUrl } from 'class-validator'

export class CreateClassDto {
  @IsString()
  @IsNotEmpty()
  name: string
}

export class UpdateClassDto {
  @IsString()
  @IsOptional()
  name?: string

  @IsUrl()
  @IsOptional()
  imageUrl?: string
}
