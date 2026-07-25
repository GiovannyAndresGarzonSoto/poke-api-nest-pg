import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcryptjs'
import * as nodemailer from 'nodemailer'
import { User } from '../users/user.entity'
import {
  SignupDto,
  SigninDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  ActivateAccountDto,
} from './dto/auth.dto'

@Injectable()
export class AuthService {
  private transporter: nodemailer.Transporter

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: process.env.ETHEREAL_USER || 'darian.mcglynn41@ethereal.email',
        pass: process.env.ETHEREAL_PASS || 'EE1E6aYJuyaSgrJwbg',
      },
    })
  }

  async signup(dto: SignupDto) {
    const exists = await this.userRepo.findOneBy({ email: dto.email })
    if (exists) throw new ConflictException('El email ya está registrado')

    const hashedPassword = await bcrypt.hash(dto.password, 16)
    const user = this.userRepo.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
    })
    await this.userRepo.save(user)

    const token = this.jwtService.sign(
      { email: user.email },
      { expiresIn: '20m' },
    )
    const activateUrl = `http://localhost:3000/api/auth/email-activate`

    await this.transporter.sendMail({
      from: '"PokeAPI" <pokeapi@ethereal.email>',
      to: user.email,
      subject: 'Activar cuenta',
      html: `<p>Hola ${user.name}, haz clic para activar tu cuenta:</p>
             <p>Tu token: <b>${token}</b></p>
             <p>Pega el token en: PUT ${activateUrl}</p>`,
    })

    return {
      success: true,
      message: 'Cuenta creada. Revisa tu email para activarla.',
    }
  }

  async signin(dto: SigninDto) {
    const user = await this.userRepo.findOne({
      where: { email: dto.email },
      select: ['id', 'name', 'email', 'password', 'active', 'role'],
    })
    if (!user) throw new NotFoundException('Usuario no encontrado')

    const valid = await bcrypt.compare(dto.password, user.password)
    if (!valid) throw new UnauthorizedException('Contraseña incorrecta')

    if (!user.active)
      throw new UnauthorizedException('Cuenta no activada. Revisa tu email.')

    const token = this.jwtService.sign(
      { _id: user.id, email: user.email, role: user.role },
      { expiresIn: '2h' },
    )

    return {
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    }
  }

  async activateAccount(dto: ActivateAccountDto) {
    const decoded = this.jwtService.verify(dto.token)
    const user = await this.userRepo.findOneBy({ email: decoded.email })
    if (!user) throw new NotFoundException('Usuario no encontrado')

    user.active = true
    await this.userRepo.save(user)

    return { success: true, message: 'Cuenta activada correctamente' }
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.userRepo.findOneBy({ email: dto.email })
    if (!user) throw new NotFoundException('Usuario no encontrado')

    const token = this.jwtService.sign(
      { email: user.email },
      { expiresIn: '20m' },
    )
    user.resetLink = token
    await this.userRepo.save(user)

    await this.transporter.sendMail({
      from: '"PokeAPI" <pokeapi@ethereal.email>',
      to: user.email,
      subject: 'Resetear contraseña',
      html: `<p>Tu token de reseteo: <b>${token}</b></p>
             <p>Pega el token y tu nueva contraseña en: PUT /api/auth/reset-password</p>`,
    })

    return { success: true, message: 'Email de reseteo enviado' }
  }

  async resetPassword(dto: ResetPasswordDto) {
    const decoded = this.jwtService.verify(dto.resetLink)
    const user = await this.userRepo.findOneBy({
      email: decoded.email,
      resetLink: dto.resetLink,
    })
    if (!user) throw new NotFoundException('Token inválido o expirado')

    user.password = await bcrypt.hash(dto.newPass, 16)
    user.resetLink = ''
    await this.userRepo.save(user)

    return { success: true, message: 'Contraseña actualizada correctamente' }
  }
}
