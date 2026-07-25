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
import { TypesService } from './types.service'
import { CreateTypeDto, UpdateTypeDto } from './dto/type.dto'

@Controller('types')
export class TypesController {
  constructor(private readonly typesService: TypesService) {}

  @Get()
  findAll() {
    return this.typesService.findAll()
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.typesService.findOne(id)
  }

  @Post()
  create(@Body() dto: CreateTypeDto) {
    return this.typesService.create(dto, '', '')
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTypeDto) {
    return this.typesService.update(id, dto)
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.typesService.remove(id)
  }
}
