import "dotenv/config";
import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";

await connectDb();
const PORT = process.env.PORT || 4000;
const app = createApp();
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
