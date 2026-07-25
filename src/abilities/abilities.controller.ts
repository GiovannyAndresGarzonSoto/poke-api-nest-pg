import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common'
import { AbilitiesService } from './abilities.service'
import { CreateAbilityDto, UpdateAbilityDto } from './dto/ability.dto'

@Controller('abilities')
export class AbilitiesController {
  constructor(private readonly abilitiesService: AbilitiesService) {}

  @Get()
  findAll() {
    return this.abilitiesService.findAll()
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.abilitiesService.findOne(id)
  }

  @Post()
  create(@Body() dto: CreateAbilityDto) {
    return this.abilitiesService.create(dto)
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAbilityDto) {
    return this.abilitiesService.update(id, dto)
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.abilitiesService.remove(id)
  }
}
