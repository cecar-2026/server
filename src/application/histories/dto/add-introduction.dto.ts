import { IsOptional, IsString } from 'class-validator';

export class AddIntroductionDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  background?: string;
}
