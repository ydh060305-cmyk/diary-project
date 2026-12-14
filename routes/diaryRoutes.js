
const express = require("express");
const router = express.Router();
const Diary = require("../models/Diary");

// 일기 목록 조회
router.get("/", async (req, res) => {
  try {
    const diaries = await Diary.find().sort({ createdAt: -1 });
    res.json(diaries);
  } catch (error) {
    res.status(500).json({ message: "일기 조회 실패" });
  }
});

// 일기 작성
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    const diary = new Diary({ title, content });
    await diary.save();

    res.status(201).json(diary);
  } catch (error) {
    res.status(500).json({ message: "일기 작성 실패" });
  }
});
// 일기 수정
router.put("/:id", async (req, res) => {
  try {
    const { title, content } = req.body;

    const diary = await Diary.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true, runValidators: true }
    );

    if (!diary) {
      return res.status(404).json({ message: "일기를 찾을 수 없습니다." });
    }

    res.json(diary);
  } catch (error) {
    res.status(500).json({ message: "일기 수정 실패" });
  }
});// 일기 삭제
router.delete("/:id", async (req, res) => {
  try {
    const diary = await Diary.findByIdAndDelete(req.params.id);

    if (!diary) {
      return res.status(404).json({ message: "일기를 찾을 수 없습니다." });
    }

    res.json({ message: "일기가 삭제되었습니다." });
  } catch (error) {
    res.status(500).json({ message: "일기 삭제 실패" });
  }
});
module.exports = router;
