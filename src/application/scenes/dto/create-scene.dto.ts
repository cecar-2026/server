import { IsArray, IsOptional, IsString } from 'class-validator';

export class CreateSceneDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  background?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  hiperObjects?: string[];

  @IsOptional()
  @IsString()
  level?: string;

  @IsOptional()
  @IsString()
  competence?: string;

  @IsOptional()
  @IsString()
  skill?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  minigame?: string[];
}
