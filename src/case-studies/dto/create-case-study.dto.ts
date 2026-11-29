import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateCaseStudyDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  context: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  problem: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  role: string;

  @IsArray()
  @IsString({ each: true })
  @MaxLength(100, { each: true })
  stack: string[];

  @IsArray()
  @IsString({ each: true })
  @MaxLength(500, { each: true })
  features: string[];

  @IsArray()
  @IsString({ each: true })
  @MaxLength(500, { each: true })
  impact: string[];

  @IsOptional()
  @IsString()
  @MaxLength(2048)
  link?: string;
}
