
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const diaryRoutes = require("./routes/diaryRoutes");

const app = express();

app.use(express.json());
app.use(express.static("public"));

// 서버 상태 확인
app.get("/api/health", (req, res) => {
  res.json({ message: "Diary server is running!" });
});

// 일기 API 연결
app.use("/api/diaries", diaryRoutes);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
