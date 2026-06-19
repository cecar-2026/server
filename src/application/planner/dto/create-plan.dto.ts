import { IsArray, IsOptional, IsString } from 'class-validator';

export class CreatePlanDto {
  @IsString()
  studentId!: string;

  @IsString()
  historyId!: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  steps?: string[];
}
