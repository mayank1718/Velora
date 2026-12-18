import app from "./src/app.js";
import { connectToDb } from "./src/database/database.js";

connectToDb();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
