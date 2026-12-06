import { Injectable } from '@nestjs/common';
import { Prisma, Project } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OwnerResolverService } from '../common/services/owner-resolver.service';
import { BaseContentService } from '../common/services/base-content.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService extends BaseContentService<
  Project,
  CreateProjectDto,
  UpdateProjectDto
> {
  constructor(
    prisma: PrismaService,
    owner: OwnerResolverService,
    private readonly cloudinary: CloudinaryService,
  ) {
    super(prisma, owner, {
      findMany: (args) => prisma.project.findMany(args),
      create: (args) => prisma.project.create(args),
      findUnique: (args) => prisma.project.findUnique(args),
      update: (args) => prisma.project.update(args),
      deleteMany: (args) => prisma.project.deleteMany(args),
      count: (args) => prisma.project.count(args),
    });
  }

  /**
   * Uploads an image to Cloudinary and stores its secure URL on the project.
   * Ownership is checked before uploading so a 404 never leaves an orphan
   * asset behind. Existing relative imageUrl values are left untouched.
   */
  async uploadImage(
    userId: string,
    id: string,
    file: Express.Multer.File,
  ): Promise<Project> {
    await this.getOwned(userId, id);
    const imageUrl = await this.cloudinary.uploadImage(
      file.buffer,
      'portfolio/projects',
    );
    return this.delegate.update({ where: { id }, data: { imageUrl } });
  }

  protected updateOrder(
    tx: Prisma.TransactionClient,
    userId: string,
    id: string,
    order: number,
  ): Promise<{ count: number }> {
    return tx.project.updateMany({ where: { id, userId }, data: { order } });
  }
}
