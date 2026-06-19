import { IsDateString, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTestDto {
  @IsString()
  name!: string;

  @IsString()
  userId!: string;

  @IsOptional()
  @IsNumber()
  assessment?: number;

  @IsOptional()
  @IsString()
  percentile?: string;

  @IsOptional()
  @IsDateString()
  dateInit?: string;

  @IsOptional()
  @IsDateString()
  dateEnd?: string;

  @IsOptional()
  @IsDateString()
  date?: string;
}
