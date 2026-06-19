import { IsDateString, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateTestDto {
  @IsOptional()
  @IsString()
  name?: string;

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
