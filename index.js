import express from "express";
import dotenv from "dotenv";
import bootstrap from "./src/app.controller.js";

dotenv.config({
  path: "./src/Config/.env"
});// تحميل متغيرات البيئة
const app = express();
const port = process.env.PORT || 5000;

await bootstrap(app, express);

app.listen(port, () => {
  console.log(` Example app listening on port ${port}`);
});
 