// Controller for handling file uploads (image and document)
exports.uploadFile = (req, res) => {
  if (!req.files || (!req.files.image && !req.files.document)) {
    return res.status(400).json({ message: "No files uploaded" });
  }
  res.status(200).json({
    message: "Files uploaded successfully!",
    image: req.files.image ? req.files.image[0] : null,
    document: req.files.document ? req.files.document[0] : null,
    body: req.body,
  });
};
