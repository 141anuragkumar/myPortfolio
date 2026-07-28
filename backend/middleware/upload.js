import multer from 'multer';

// Files are held in memory, then streamed straight to Cloudinary —
// nothing touches disk on the server itself.
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif|pdf|mp4|webm|mov/;
    const ext = file.originalname.split('.').pop().toLowerCase();
    if (allowed.test(ext)) return cb(null, true);
    cb(new Error(`File type ".${ext}" is not allowed.`));
  },
});

export default upload;
