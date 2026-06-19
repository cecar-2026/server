import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UpsertStatusDto } from '../../application/status/dto/upsert-status.dto';
import { StatusService } from '../../application/status/status.service';
import { CurrentUser } from '../../infrastructure/auth/current-user.decorator';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { Roles } from '../../infrastructure/auth/roles.decorator';
import { RolesGuard } from '../../infrastructure/auth/roles.guard';
import type { RequestUser } from '../../infrastructure/auth/request-user.type';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class StatusController {
  constructor(private readonly statusService: StatusService) {}

  @Roles('admin', 'teacher')
  @Post('status')
  upsert(@Body() payload: UpsertStatusDto) {
    return this.statusService.upsert(payload);
  }

  @Roles('admin', 'teacher', 'student')
  @Get('students/:studentId/status')
  getStudentStatus(
    @Param('studentId') studentId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.statusService.findByStudentForUser(studentId, user);
  }
}
