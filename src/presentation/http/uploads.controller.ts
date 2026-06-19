import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage, type StorageEngine } from 'multer';
import type { Request } from 'express';
import { extname } from 'path';
import { JwtAuthGuard } from '../../infrastructure/auth/jwt-auth.guard';
import { Roles } from '../../infrastructure/auth/roles.decorator';
import { RolesGuard } from '../../infrastructure/auth/roles.guard';
import { UploadsService } from '../../application/uploads/uploads.service';

function safeFilename(originalName: string) {
  const extension = extname(originalName);
  const base = originalName.replace(extension, '').replace(/[^a-zA-Z0-9-_]/g, '_');
  return `${Date.now()}-${base}${extension}`;
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  private static readonly storage: StorageEngine = diskStorage({
    destination: './files/uploads',
    filename: (_req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) =>
      cb(null, safeFilename(file.originalname)),
  });

  @Roles('admin', 'teacher')
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: UploadsController.storage,
      limits: {
        fileSize: 15 * 1024 * 1024,
      },
    }),
  )
  upload(@UploadedFile() file?: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    return this.uploadsService.buildUploadResponse(file);
  }
}
