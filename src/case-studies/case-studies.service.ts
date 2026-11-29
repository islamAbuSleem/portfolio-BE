import { Injectable } from '@nestjs/common';
import { Prisma, CaseStudy } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OwnerResolverService } from '../common/services/owner-resolver.service';
import { BaseContentService } from '../common/services/base-content.service';
import { CreateCaseStudyDto } from './dto/create-case-study.dto';
import { UpdateCaseStudyDto } from './dto/update-case-study.dto';

@Injectable()
export class CaseStudiesService extends BaseContentService<
  CaseStudy,
  CreateCaseStudyDto,
  UpdateCaseStudyDto
> {
  constructor(prisma: PrismaService, owner: OwnerResolverService) {
    super(prisma, owner, {
      findMany: (args) => prisma.caseStudy.findMany(args),
      create: (args) => prisma.caseStudy.create(args),
      findUnique: (args) => prisma.caseStudy.findUnique(args),
      update: (args) => prisma.caseStudy.update(args),
      deleteMany: (args) => prisma.caseStudy.deleteMany(args),
      count: (args) => prisma.caseStudy.count(args),
    });
  }

  protected updateOrder(
    tx: Prisma.TransactionClient,
    userId: string,
    id: string,
    order: number,
  ): Promise<{ count: number }> {
    return tx.caseStudy.updateMany({ where: { id, userId }, data: { order } });
  }
}
