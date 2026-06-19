import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { CreateSceneDto } from '../../application/scenes/dto/create-scene.dto';
import { UpdateSceneDto } from '../../application/scenes/dto/update-scene.dto';
import { ScenesService } from '../../application/scenes/scenes.service';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { Roles } from '../../infrastructure/auth/roles.decorator';
import { RolesGuard } from '../../infrastructure/auth/roles.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class ScenesController {
  constructor(private readonly scenesService: ScenesService) {}

  @Roles('admin', 'teacher', 'student')
  @Get('scenes')
  findAll() {
    return this.scenesService.findAll();
  }

  @Roles('admin', 'teacher', 'student')
  @Get('scene/:id')
  findOneById(@Param('id') id: string) {
    return this.scenesService.findOneById(id);
  }

  @Roles('admin', 'teacher')
  @Post('scenes')
  create(@Body() payload: CreateSceneDto) {
    return this.scenesService.create(payload);
  }

  @Roles('admin', 'teacher')
  @Put('scenes/:id')
  update(@Param('id') id: string, @Body() payload: UpdateSceneDto) {
    return this.scenesService.update(id, payload);
  }

  @Roles('admin', 'teacher')
  @Delete('scenes/:id')
  delete(@Param('id') id: string) {
    return this.scenesService.delete(id);
  }
}
