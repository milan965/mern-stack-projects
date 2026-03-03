import multer from 'multer'

const storage = multer.diskStorage({});

const imageUpload = multer({ storage: storage }).single('image');

export default imageUpload;