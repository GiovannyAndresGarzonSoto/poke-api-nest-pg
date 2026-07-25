import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  IsOptional,
} from 'class-validator'

export class SignupDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsEmail()
  email: string

  @IsString()
  @MinLength(6)
  password: string
}

export class SigninDto {
  @IsEmail()
  email: string

  @IsString()
  password: string
}

export class ForgotPasswordDto {
  @IsEmail()
  email: string
}

export class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  resetLink: string

  @IsString()
  @MinLength(6)
  newPass: string
}

export class ActivateAccountDto {
  @IsString()
  @IsNotEmpty()
  token: string
}
