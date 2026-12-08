import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { connectDb } from "./db.js";

const config = loadConfig();
await connectDb(config.MONGODB_URI);
createApp(config).listen(config.PORT, () => {
  console.log(`Portfolio API listening on http://localhost:${config.PORT}`);
});
