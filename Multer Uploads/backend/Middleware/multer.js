const multer = require("multer");
const path = require("path");

// Set storage engine with dynamic destination
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "image") {
      cb(null, "Uploads/");
    } else if (file.fieldname === "document") {
      cb(null, "Documents/");
    } else {
      cb(new Error("Unexpected field!"), null);
    }
  },
  filename: function (req, file, cb) {
    const date = new Date().toISOString().replace(/:/g, "-");
    cb(null, `${date}-${file.originalname}`);
  },
});

// File filter to allow images for 'image' field and docs/images for 'document' field
const fileFilter = (req, file, cb) => {
  if (file.fieldname === "image") {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed for image field!"), false);
    }
  } else if (file.fieldname === "document") {
    // Accept common document and image types
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
      "image/png",
      "image/jpeg",
      "image/jpg",
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Only PDF, DOC, DOCX, TXT, PNG, JPG, JPEG files are allowed for document field!"
        ),
        false
      );
    }
  } else {
    cb(new Error("Unexpected field!"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB file size limit
});

module.exports = upload;
