const express = require("express");
const upload = require("../Middleware/multer");
const { uploadFile } = require("../Controllers/upload.controller");

const router = express.Router();

// File upload route for both image and document
router.post(
  "/upload",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  uploadFile
);

module.exports = router;
