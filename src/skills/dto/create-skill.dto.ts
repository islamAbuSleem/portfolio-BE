import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

const SKILL_GROUP_LABELS = [
  'Frontend',
  'State Management & Routing',
  'UI & Styling',
  'Backend & Data',
  'Additional',
];

export class CreateSkillDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsString()
  @IsIn(SKILL_GROUP_LABELS)
  category: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  proficiency?: number;

  @IsOptional()
  @IsString()
  @MaxLength(256)
  icon?: string;
}
