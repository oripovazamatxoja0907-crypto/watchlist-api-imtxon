import "dotenv/config";
import express from "express";
import router from "./routes/index.js";
const app = express();
app.use(express.json());
app.use("/api/v1", router);
app.use((err, req, res, next) => {
if (err.type === "entity.parse.failed") {
return res.status(400).json({ message: "Body notogri Json formatda" });
}
res.status(500).json({ message: "Internal server error" });
});
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
