import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HistoriesService } from '../application/histories/histories.service';
import { History, HistorySchema } from '../infrastructure/persistence/mongoose/schemas/history.schema';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { HistoriesController } from '../presentation/http/histories.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: History.name, schema: HistorySchema }])],
  controllers: [HistoriesController],
  providers: [HistoriesService, RolesGuard],
  exports: [HistoriesService],
})
export class HistoriesModule {}
