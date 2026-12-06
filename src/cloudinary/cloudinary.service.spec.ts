import { ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryService } from './cloudinary.service';

jest.mock('cloudinary', () => ({
  v2: {
    config: jest.fn(),
    uploader: { upload_stream: jest.fn() },
  },
}));

const mockedCloudinary = cloudinary as unknown as {
  config: jest.Mock;
  uploader: { upload_stream: jest.Mock };
};

function configWith(values: Record<string, string | undefined>): ConfigService {
  return {
    get: jest.fn((key: string) => values[key]),
  } as unknown as ConfigService;
}

const fullConfig = {
  CLOUDINARY_CLOUD_NAME: 'demo-cloud',
  CLOUDINARY_API_KEY: 'demo-key',
  CLOUDINARY_API_SECRET: 'demo-secret',
};

describe('CloudinaryService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('throws 503 instead of uploading when credentials are missing', async () => {
    const service = new CloudinaryService(configWith({}));

    await expect(service.uploadImage(Buffer.from('x'))).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    expect(mockedCloudinary.uploader.upload_stream).not.toHaveBeenCalled();
  });

  it('uploads the buffer to the portfolio/projects folder and resolves the secure url', async () => {
    const service = new CloudinaryService(configWith(fullConfig));
    const secureUrl =
      'https://res.cloudinary.com/demo-cloud/image/upload/v1/portfolio/projects/cat.png';
    const end = jest.fn();
    mockedCloudinary.uploader.upload_stream.mockImplementation(
      (_options, callback) => {
        callback(null, { secure_url: secureUrl });
        return { end };
      },
    );
    const buffer = Buffer.from('image-bytes');

    const result = await service.uploadImage(buffer);

    expect(result).toBe(secureUrl);
    expect(mockedCloudinary.config).toHaveBeenCalledWith(
      expect.objectContaining({
        cloud_name: 'demo-cloud',
        api_key: 'demo-key',
        api_secret: 'demo-secret',
        secure: true,
      }),
    );
    expect(mockedCloudinary.uploader.upload_stream).toHaveBeenCalledWith(
      expect.objectContaining({
        folder: 'portfolio/projects',
        resource_type: 'image',
      }),
      expect.any(Function),
    );
    expect(end).toHaveBeenCalledWith(buffer);
  });

  it('rejects when Cloudinary reports an error', async () => {
    const service = new CloudinaryService(configWith(fullConfig));
    mockedCloudinary.uploader.upload_stream.mockImplementation(
      (_options, callback) => {
        callback(new Error('upload exploded'));
        return { end: jest.fn() };
      },
    );

    await expect(service.uploadImage(Buffer.from('x'))).rejects.toThrow(
      'upload exploded',
    );
  });
});
