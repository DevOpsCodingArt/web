const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/mongo");
const morgan = require("morgan");
const cors = require("cors");
const appRouter = require("./Routes/appRouter");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
connectDB();

// Connect to MongoDB

app.use("/api/user", appRouter);

app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
