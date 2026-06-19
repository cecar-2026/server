import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateTestDto } from '../../application/tests/dto/create-test.dto';
import { UpdateTestDto } from '../../application/tests/dto/update-test.dto';
import { TestsService } from '../../application/tests/tests.service';
import { CurrentUser } from '../../infrastructure/auth/current-user.decorator';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { Roles } from '../../infrastructure/auth/roles.decorator';
import { RolesGuard } from '../../infrastructure/auth/roles.guard';
import type { RequestUser } from '../../infrastructure/auth/request-user.type';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tests')
export class TestsController {
  constructor(private readonly testsService: TestsService) {}

  @Roles('admin', 'teacher')
  @Post()
  create(@Body() payload: CreateTestDto) {
    return this.testsService.create(payload);
  }

  @Roles('admin', 'teacher')
  @Get()
  findAll() {
    return this.testsService.findAll();
  }

  @Roles('admin', 'teacher', 'student')
  @Get('student/:studentId')
  findByStudent(
    @Param('studentId') studentId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.testsService.findByStudentForUser(studentId, user);
  }

  @Roles('admin', 'teacher', 'student')
  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.testsService.findOneForUser(id, user);
  }

  @Roles('admin', 'teacher')
  @Patch(':id')
  update(@Param('id') id: string, @Body() payload: UpdateTestDto) {
    return this.testsService.update(id, payload);
  }

  @Roles('admin', 'teacher')
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.testsService.delete(id);
  }
}
