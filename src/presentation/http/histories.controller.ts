import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { AddIntroductionDto } from '../../application/histories/dto/add-introduction.dto';
import { CreateHistoryDto } from '../../application/histories/dto/create-history.dto';
import { UpdateHistoryDto } from '../../application/histories/dto/update-history.dto';
import { HistoriesService } from '../../application/histories/histories.service';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { Roles } from '../../infrastructure/auth/roles.decorator';
import { RolesGuard } from '../../infrastructure/auth/roles.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class HistoriesController {
  constructor(private readonly historiesService: HistoriesService) {}

  @Roles('admin', 'teacher')
  @Post('history')
  create(@Body() payload: CreateHistoryDto) {
    return this.historiesService.create(payload);
  }

  @Roles('admin', 'teacher', 'student')
  @Get('history')
  findAll() {
    return this.historiesService.findAll();
  }

  @Roles('admin', 'teacher', 'student')
  @Get('history/:id')
  findOne(@Param('id') id: string) {
    return this.historiesService.findOne(id);
  }

  @Roles('admin', 'teacher')
  @Put('history/:id')
  update(@Param('id') id: string, @Body() payload: UpdateHistoryDto) {
    return this.historiesService.update(id, payload);
  }

  @Roles('admin', 'teacher')
  @Delete('history/:id')
  delete(@Param('id') id: string) {
    return this.historiesService.delete(id);
  }

  @Roles('admin', 'teacher')
  @Put('history/:id/introduction')
  addIntroduction(@Param('id') id: string, @Body() payload: AddIntroductionDto) {
    return this.historiesService.addIntroduction(id, payload);
  }

  @Roles('admin', 'teacher')
  @Delete('history/:historyId/introduction/:id')
  deleteIntroduction(@Param('historyId') historyId: string, @Param('id') id: string) {
    return this.historiesService.removeIntroduction(historyId, id);
  }
}
