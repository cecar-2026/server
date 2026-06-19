import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ScenesService } from '../application/scenes/scenes.service';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { Scene, SceneSchema } from '../infrastructure/persistence/mongoose/schemas/scene.schema';
import { ScenesController } from '../presentation/http/scenes.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Scene.name, schema: SceneSchema }])],
  controllers: [ScenesController],
  providers: [ScenesService, RolesGuard],
  exports: [ScenesService],
})
export class ScenesModule {}
