import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PlannerService } from '../application/planner/planner.service';
import { History, HistorySchema } from '../infrastructure/persistence/mongoose/schemas/history.schema';
import { PlanEntity, PlanSchema } from '../infrastructure/persistence/mongoose/schemas/plan.schema';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { PlannerController } from '../presentation/http/planner.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PlanEntity.name, schema: PlanSchema },
      { name: History.name, schema: HistorySchema },
    ]),
  ],
  controllers: [PlannerController],
    providers: [PlannerService, RolesGuard],
  exports: [PlannerService],
})
export class PlannerModule {}
