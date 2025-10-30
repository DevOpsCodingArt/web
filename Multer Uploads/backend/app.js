const express = require("express");
const router = require("./Routes/app.route");

const app = express();
const PORT = 3000;
const cors = require("cors");

app.use(cors()); // Allow all origins (or use specific origin below)

app.use(express.json());

// Connect to MongoDB

// Serve static files from Uploads folder
app.use("/uploads", express.static("Uploads"));

// Use router for all API routes
app.use("/", router);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
