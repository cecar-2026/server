import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class IntroductionDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  background?: string;
}

export class UpdateHistoryDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  competence?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IntroductionDto)
  introductions?: IntroductionDto[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  sceneIds?: string[];
}
