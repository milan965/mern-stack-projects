// import multer from 'multer'

// const storage = multer({dest:"uploads/"})

// //single file upload

// export const singleUpload = multer({ dest: "/" }).single("avatar");

// export const multipleUpload = multer({storage}).array("files",5);


import multer from "multer";

const storage = multer.memoryStorage();

export const singleUpload = multer({ storage }).single("avatar");
export const multipleUpload = multer({ storage }).array("files", 5);
