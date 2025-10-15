const multer = require("multer");
const path = require("path");
const fs = require("fs");

// === upload files local, create directory for uploads file ===
const uploadDir = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() + 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

module.exports = multer({ storage: storage });
