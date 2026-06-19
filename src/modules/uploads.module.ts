import { Module } from '@nestjs/common';
import { UploadsService } from '../application/uploads/uploads.service';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { UploadsController } from '../presentation/http/uploads.controller';

@Module({
  controllers: [UploadsController],
  providers: [UploadsService, RolesGuard],
})
export class UploadsModule {}
