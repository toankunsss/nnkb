var express = require("express");
var router = express.Router();
const tutorials = require("../controllers/tutorial.controller.js");

// Tạo Tutorial mới
router.post("/", tutorials.create);

// Lấy tất cả Tutorials
router.get("/", tutorials.findAll);

// Route đặc biệt cho yêu cầu: /tutorial/getall
router.get("/getall", tutorials.getAll);

// Lấy tất cả Tutorials đã published
router.get("/published", tutorials.findAllPublished);

// Lấy Tutorial theo id
router.get("/:id", tutorials.findOne);

// Cập nhật Tutorial theo id
router.put("/:id", tutorials.update);

// Xóa Tutorial theo id
router.delete("/:id", tutorials.delete);

// Xóa tất cả Tutorials
router.delete("/", tutorials.deleteAll);

module.exports = router;
