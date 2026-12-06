import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  UploadApiOptions,
  UploadApiResponse,
  v2 as cloudinary,
} from 'cloudinary';

const DEFAULT_FOLDER = 'portfolio/projects';

/**
 * Thin wrapper around the Cloudinary SDK.
 *
 * Credentials are optional: without them the app still boots (local
 * development, tests) and only image uploads fail with a clear 503.
 */
@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);
  private readonly cloudName?: string;
  private readonly apiKey?: string;
  private readonly apiSecret?: string;

  constructor(private readonly configService: ConfigService) {
    this.cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    this.apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    this.apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');
  }

  isConfigured(): boolean {
    return Boolean(this.cloudName && this.apiKey && this.apiSecret);
  }

  /**
   * Uploads an in-memory image buffer and resolves the secure (https) URL.
   */
  async uploadImage(
    buffer: Buffer,
    folder: string = DEFAULT_FOLDER,
  ): Promise<string> {
    if (!this.isConfigured()) {
      throw new ServiceUnavailableException('Image upload is not configured');
    }

    cloudinary.config({
      cloud_name: this.cloudName,
      api_key: this.apiKey,
      api_secret: this.apiSecret,
      secure: true,
    });

    return new Promise<string>((resolve, reject) => {
      const options: UploadApiOptions = {
        folder,
        resource_type: 'image',
      };

      const stream = cloudinary.uploader.upload_stream(
        options,
        (error, result?: UploadApiResponse) => {
          if (error || !result) {
            const message = error?.message ?? 'no result';
            this.logger.error(`Cloudinary upload failed: ${message}`);
            reject(new Error(`Cloudinary upload failed: ${message}`));
            return;
          }
          resolve(result.secure_url);
        },
      );

      stream.end(buffer);
    });
  }
}
