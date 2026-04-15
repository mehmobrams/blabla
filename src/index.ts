import express from "express";
import blablaRouter from "./routes/blabla";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.use("/blabla", blablaRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
