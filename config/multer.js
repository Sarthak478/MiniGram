const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "mini-instagram",
    allowed_formats: ["jpg","png","jpeg","webp"]
  }
});

module.exports = multer({ storage });