import { Module } from '@nestjs/common';
import { ActivitiesService } from '../application/activities/activities.service';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { ActivitiesController } from '../presentation/http/activities.controller';

@Module({
  controllers: [ActivitiesController],
  providers: [ActivitiesService, RolesGuard],
})
export class ActivitiesModule {}
