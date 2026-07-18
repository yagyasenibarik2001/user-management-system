require("dotenv").config();

const app = require("./src/app");
const db = require("./src/config/db");

const PORT = process.env.PORT || 5000;

// (async () => {
//   try {
//     await db.query("SELECT 1");
//     console.log("MySQL Connected");

//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.log("Database Error:", error.message);
//   }
// })();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});