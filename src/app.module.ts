import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GetHealthUseCase } from './application/health/get-health.use-case';
import { validate } from './infrastructure/config/env.validation';
import { DatabaseModule } from './infrastructure/database/database.module';
import { ActivitiesModule } from './modules/activities.module';
import { AuthModule } from './modules/auth.module';
import { HistoriesModule } from './modules/histories.module';
import { PlannerModule } from './modules/planner.module';
import { ScenesModule } from './modules/scenes.module';
import { StatusModule } from './modules/status.module';
import { TestsModule } from './modules/tests.module';
import { UploadsModule } from './modules/uploads.module';
import { UsersModule } from './modules/users.module';
import { HealthController } from './presentation/http/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
    }),
    DatabaseModule,
    UsersModule,
    AuthModule,
    HistoriesModule,
    ScenesModule,
    TestsModule,
    StatusModule,
    PlannerModule,
    ActivitiesModule,
    UploadsModule,
  ],
  controllers: [HealthController],
  providers: [GetHealthUseCase],
})
export class AppModule {}
