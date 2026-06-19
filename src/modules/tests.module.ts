import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TestsService } from '../application/tests/tests.service';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { TestEntity, TestSchema } from '../infrastructure/persistence/mongoose/schemas/test.schema';
import { TestsController } from '../presentation/http/tests.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: TestEntity.name, schema: TestSchema }])],
  controllers: [TestsController],
  providers: [TestsService, RolesGuard],
  exports: [TestsService],
})
export class TestsModule {}
