import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from '../application/users/users.service';
import { RolesGuard } from '../infrastructure/auth/roles.guard';
import { UsersController } from '../presentation/http/users.controller';
import { User, UserSchema } from '../infrastructure/persistence/mongoose/schemas/user.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  controllers: [UsersController],
  providers: [UsersService, RolesGuard],
  exports: [UsersService],
})
export class UsersModule {}
