import { Injectable } from '@nestjs/common';

@Injectable()
export class UploadsService {
  buildUploadResponse(file: Express.Multer.File) {
    return {
      success: true,
      message: 'File uploaded',
      fileName: file.filename,
      fileSize: file.size,
      fileType: file.mimetype,
      path: `/uploads/${file.filename}`,
    };
  }
}
