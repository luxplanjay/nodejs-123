import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

const app = express();

app.use(cors());
app.use(helmet());
// HTTP-тіло > string > у обєкт > req.body
app.use(express.json());

app.use((req, res, next) => {
  console.log(`New request: ${req.method} ${req.url}`);
  next();
});

app.use((req, res, next) => {
  console.log(`Middleware A`);
  next();
});

app.get("/test-error", () => {
  throw new Error("HEEEEEEEELLLLPPPPP!!!!");
});

app.get("/students", (req, res) => {
  res.status(200).json({ message: "Get all students route" });
});

app.get("/students/:studentId", (req, res) => {
  const { studentId } = req.params;

  res.status(200).json({
    message: `Get one student route for id: ${studentId}`,
  });
});

app.post("/students", (req, res) => {
  console.log(req.body);

  res.status(201).json({
    message: `Create student route ${req.body.name}`,
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  const isProd = process.env.NODE_ENV === "production";

  // if (isProd) {
  // відправти помилку в сервіс помилок sendToSentry(err)
  // }

  res.status(500).json({
    message: isProd ? "Server error" : err.stack,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on localhost:${process.env.PORT}`);
});
