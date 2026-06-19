import { IsObject, IsOptional, IsString } from 'class-validator';

export class UpsertStatusDto {
  @IsString()
  studentId!: string;

  @IsOptional()
  @IsString()
  testId?: string;

  @IsOptional()
  @IsObject()
  observation?: Record<string, boolean>;

  @IsOptional()
  @IsObject()
  comparison?: Record<string, boolean>;

  @IsOptional()
  @IsObject()
  clasification?: Record<string, boolean>;

  @IsOptional()
  @IsObject()
  description?: Record<string, boolean>;
}
