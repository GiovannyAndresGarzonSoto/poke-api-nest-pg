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
import { MovesService } from './moves.service'
import { CreateMoveDto, UpdateMoveDto } from './dto/move.dto'

@Controller('moves')
export class MovesController {
  constructor(private readonly movesService: MovesService) {}

  @Get()
  findAll() {
    return this.movesService.findAll()
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.movesService.findOne(id)
  }

  @Post()
  create(@Body() dto: CreateMoveDto) {
    return this.movesService.create(dto)
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMoveDto) {
    return this.movesService.update(id, dto)
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.movesService.remove(id)
  }
}
