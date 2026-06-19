import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreatePlanDto } from '../../application/planner/dto/create-plan.dto';
import { GeneratePlanDto } from '../../application/planner/dto/generate-plan.dto';
import { PlannerService } from '../../application/planner/planner.service';
import { CurrentUser } from '../../infrastructure/auth/current-user.decorator';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { Roles } from '../../infrastructure/auth/roles.decorator';
import { RolesGuard } from '../../infrastructure/auth/roles.guard';
import type { RequestUser } from '../../infrastructure/auth/request-user.type';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class PlannerController {
  constructor(private readonly plannerService: PlannerService) {}

  @Roles('admin', 'teacher')
  @Post('planner')
  createPlan(@Body() payload: CreatePlanDto) {
    return this.plannerService.createPlan(payload);
  }

  @Roles('admin', 'teacher')
  @Post('generate_plan')
  generatePlan(@Body() payload: GeneratePlanDto) {
    return this.plannerService.generatePlan(payload);
  }

  @Roles('admin', 'teacher')
  @Get('planner/students')
  findStudentsPlanned() {
    return this.plannerService.findStudentsPlanned();
  }

  @Roles('admin', 'teacher', 'student')
  @Get('planner/student/:idStudent')
  findStudentPlan(
    @Param('idStudent') idStudent: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.plannerService.findStudentPlanForUser(idStudent, user);
  }
}
