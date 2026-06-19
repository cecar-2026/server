import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ActivitiesService } from '../../application/activities/activities.service';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { Roles } from '../../infrastructure/auth/roles.decorator';
import { RolesGuard } from '../../infrastructure/auth/roles.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Roles('admin', 'teacher')
  @Post('activitiesH5P')
  processActivities(@Body() payload: Record<string, unknown>) {
    return this.activitiesService.processActivities(payload);
  }
}
