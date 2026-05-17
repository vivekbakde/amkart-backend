import multer from "multer";
import path from "path";


// const storage = multer.diskStorage({
//    destination: function (req, file, cb) {
//       cb(null, "uploads/");
//    },

//    filename: function (req, file, cb) {
//       cb(null, Date.now() + "-" + file.originalname);
//    },
// });

export const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname)
  },
})

const filter = (req,file,cb) => {
   const allowedTypes = /jpg|jpeg|png|webp/;
    const isValid = allowedTypes.test(
      path.extname(file.originalname).toLowerCase()
   );
   if (isValid) {
      cb(null, true);
   } else {
      cb(new Error("Only images are allowed"));
   }
}
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: filter });

export default upload;