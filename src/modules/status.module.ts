import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StatusService } from '../application/status/status.service';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { StatusEntity, StatusSchema } from '../infrastructure/persistence/mongoose/schemas/status.schema';
import { StatusController } from '../presentation/http/status.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: StatusEntity.name, schema: StatusSchema }])],
  controllers: [StatusController],
  providers: [StatusService, RolesGuard],
  exports: [StatusService],
})
export class StatusModule {}
