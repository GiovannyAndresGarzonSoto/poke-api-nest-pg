import { Controller, Post, Put, Body } from '@nestjs/common'
import { AuthService } from './auth.service'
import {
  SignupDto,
  SigninDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  ActivateAccountDto,
} from './dto/auth.dto'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signup(@Body() dto: SignupDto) {
    return this.authService.signup(dto)
  }

  @Post('signin')
  signin(@Body() dto: SigninDto) {
    return this.authService.signin(dto)
  }

  @Put('email-activate')
  activateAccount(@Body() dto: ActivateAccountDto) {
    return this.authService.activateAccount(dto)
  }

  @Put('forgot-password')
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto)
  }

  @Put('reset-password')
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto)
  }
}
