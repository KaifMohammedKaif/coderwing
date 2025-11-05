import multer from "multer";

const storage = multer.diskStorage({});
const upload = multer({ storage }); // saves file temporarily in memory

export default upload;
