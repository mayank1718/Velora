import app from "./src/app.js";
import { connectToDb } from "./src/database/database.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectToDb();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
