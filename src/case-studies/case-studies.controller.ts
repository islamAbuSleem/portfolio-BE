import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CaseStudiesService } from './case-studies.service';
import { CurrentUserId } from '../common/decorators/current-user.decorator';
import { CreateCaseStudyDto } from './dto/create-case-study.dto';
import { UpdateCaseStudyDto } from './dto/update-case-study.dto';
import { ReorderDto } from '../common/dto/reorder.dto';

@Controller('case-studies')
export class CaseStudiesController {
  constructor(private readonly caseStudiesService: CaseStudiesService) {}

  @Get()
  getAll() {
    return this.caseStudiesService.findAll();
  }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@CurrentUserId() userId: string, @Body() dto: CreateCaseStudyDto) {
    return this.caseStudiesService.create(userId, dto);
  }

  @Patch('reorder')
  @UseGuards(AuthGuard('jwt'))
  reorder(@CurrentUserId() userId: string, @Body() dto: ReorderDto) {
    return this.caseStudiesService.updateMany(userId, dto.items);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  update(
    @CurrentUserId() userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateCaseStudyDto,
  ) {
    return this.caseStudiesService.update(userId, id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  remove(@CurrentUserId() userId: string, @Param('id') id: string) {
    return this.caseStudiesService.remove(userId, id);
  }
}
