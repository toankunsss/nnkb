const db = require("../models");
const Tutorial = db.Tutorial;
const Category = db.Category;
const Op = db.Sequelize.Op;

// Tạo Tutorial mới
exports.create = (req, res) => {
  // Validate request
  if (!req.body.title) {
    res.status(400).send({
      message: "Title không được để trống!",
    });
    return;
  }

  // Tạo Tutorial
  const tutorial = {
    title: req.body.title,
    description: req.body.description,
    content: req.body.content,
    published: req.body.published ? req.body.published : false,
    categoryId: req.body.categoryId,
  };

  // Lưu Tutorial vào database
  Tutorial.create(tutorial)
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Lỗi khi tạo Tutorial.",
      });
    });
};

// Lấy tất cả Tutorials
exports.findAll = (req, res) => {
  const title = req.query.title;
  var condition = title ? { title: { [Op.like]: `%${title}%` } } : null;

  Tutorial.findAll({
    where: condition,
    include: [
      {
        model: Category,
        as: "category",
      },
    ],
  })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Lỗi khi lấy danh sách Tutorial.",
      });
    });
};

// Tìm một Tutorial theo id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Tutorial.findByPk(id, {
    include: [
      {
        model: Category,
        as: "category",
      },
    ],
  })
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Không tìm thấy Tutorial với id=${id}.`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Lỗi khi tìm Tutorial với id=" + id,
      });
    });
};

// Cập nhật Tutorial theo id
exports.update = (req, res) => {
  const id = req.params.id;

  Tutorial.update(req.body, {
    where: { id: id },
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: "Tutorial đã được cập nhật thành công.",
        });
      } else {
        res.send({
          message: `Không thể cập nhật Tutorial với id=${id}. Có thể Tutorial không tồn tại hoặc req.body rỗng!`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Lỗi khi cập nhật Tutorial với id=" + id,
      });
    });
};

// Xóa Tutorial theo id
exports.delete = (req, res) => {
  const id = req.params.id;

  Tutorial.destroy({
    where: { id: id },
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: "Tutorial đã được xóa thành công!",
        });
      } else {
        res.send({
          message: `Không thể xóa Tutorial với id=${id}. Có thể Tutorial không tồn tại!`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Không thể xóa Tutorial với id=" + id,
      });
    });
};

// Xóa tất cả Tutorials
exports.deleteAll = (req, res) => {
  Tutorial.destroy({
    where: {},
    truncate: false,
  })
    .then((nums) => {
      res.send({ message: `${nums} Tutorials đã được xóa thành công!` });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Lỗi khi xóa tất cả Tutorials.",
      });
    });
};

// Tìm tất cả Tutorials đã published
exports.findAllPublished = (req, res) => {
  Tutorial.findAll({
    where: { published: true },
    include: [
      {
        model: Category,
        as: "category",
      },
    ],
  })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Lỗi khi lấy danh sách Tutorial đã published.",
      });
    });
};

// Alias cho findAll để tương thích với route /getall
exports.getAll = exports.findAll;
