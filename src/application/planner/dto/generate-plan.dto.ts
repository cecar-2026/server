import { IsArray, IsString } from 'class-validator';

export class GeneratePlanDto {
  @IsArray()
  @IsString({ each: true })
  studentIds!: string[];

  @IsString()
  historyId!: string;
}
