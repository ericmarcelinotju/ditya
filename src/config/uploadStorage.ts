import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { config } from '.';

export const defaultStorage = (folder: string) =>
  diskStorage({
    // Specify where to save the file
    destination: (req, file, cb) => {
      cb(null, join(config.mediaPath, folder));
    },
    // Specify the file name
    filename: (req, file, cb) => {
      const ext = extname(file.originalname);
      cb(null, Date.now() + ext);
    },
  });
