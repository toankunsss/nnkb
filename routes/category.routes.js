var express = require("express");
var router = express.Router();
const categories = require("../controllers/category.controller.js");

// Tạo Category mới
router.post("/", categories.create);

// Lấy tất cả Categories
router.get("/", categories.findAll);

// Lấy Category theo id
router.get("/:id", categories.findOne);

// Cập nhật Category theo id
router.put("/:id", categories.update);

// Xóa Category theo id
router.delete("/:id", categories.delete);

// Xóa tất cả Categories
router.delete("/", categories.deleteAll);

module.exports = router;
