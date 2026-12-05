import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OwnerResolverService } from '../common/services/owner-resolver.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { ProjectsService } from './projects.service';

describe('ProjectsService', () => {
  let service: ProjectsService;
  let prisma: {
    project: Record<string, jest.Mock>;
    $transaction: jest.Mock;
  };
  let owner: OwnerResolverService;
  let cloudinary: { uploadImage: jest.Mock };

  const userId = 'user-1';
  const projectId = 'project-1';
  const project = {
    id: projectId,
    title: 'E-Commerce Platform',
    imageUrl: '/projects/ecommerce.png',
    order: 0,
    userId,
  };
  const file = { buffer: Buffer.from('image-bytes') } as Express.Multer.File;

  beforeEach(() => {
    prisma = {
      project: {
        findMany: jest.fn(),
        create: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        deleteMany: jest.fn(),
        count: jest.fn(),
      },
      $transaction: jest.fn(),
    };
    owner = { firstUserId: jest.fn() } as unknown as OwnerResolverService;
    cloudinary = { uploadImage: jest.fn() };
    service = new ProjectsService(
      prisma as unknown as PrismaService,
      owner,
      cloudinary as unknown as CloudinaryService,
    );
  });

  describe('uploadImage', () => {
    it('uploads to Cloudinary and stores the secure url on the project', async () => {
      const secureUrl =
        'https://res.cloudinary.com/demo-cloud/image/upload/v1/portfolio/projects/cat.png';
      prisma.project.findUnique.mockResolvedValue(project);
      cloudinary.uploadImage.mockResolvedValue(secureUrl);
      prisma.project.update.mockResolvedValue({
        ...project,
        imageUrl: secureUrl,
      });

      const result = await service.uploadImage(userId, projectId, file);

      expect(prisma.project.findUnique).toHaveBeenCalledWith({
        where: { id: projectId, userId },
      });
      expect(cloudinary.uploadImage).toHaveBeenCalledWith(
        file.buffer,
        'portfolio/projects',
      );
      expect(prisma.project.update).toHaveBeenCalledWith({
        where: { id: projectId },
        data: { imageUrl: secureUrl },
      });
      expect(result.imageUrl).toBe(secureUrl);
    });

    it('throws 404 and uploads nothing when the project is not owned', async () => {
      prisma.project.findUnique.mockResolvedValue(null);

      await expect(
        service.uploadImage(userId, projectId, file),
      ).rejects.toBeInstanceOf(NotFoundException);

      expect(cloudinary.uploadImage).not.toHaveBeenCalled();
      expect(prisma.project.update).not.toHaveBeenCalled();
    });
  });
});
