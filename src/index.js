
const express = require("express");
require("dotenv").config();
const triageRoutes = require("./routes/triage.route");

const app = express();

const PORT = process.env.PORT;

app.use(express.json());

app.use("/triage", triageRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
