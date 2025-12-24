const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const dotenv = require("dotenv").config();
const connectDb = require("./config/dbConnection")
connectDb();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(errorHandler);

app.listen(port, async () => {
  console.log("server is listening on ", port);
});