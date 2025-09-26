const db = require("../models");
const Category = db.Category;
const Op = db.Sequelize.Op;

// Tạo Category mới
exports.create = (req, res) => {
  // Validate request
  if (!req.body.name) {
    res.status(400).send({
      message: "Name không được để trống!",
    });
    return;
  }

  // Tạo Category
  const category = {
    name: req.body.name,
    description: req.body.description,
  };

  // Lưu Category vào database
  Category.create(category)
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Lỗi khi tạo Category.",
      });
    });
};

// Lấy tất cả Categories
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Category.findAll({
    where: condition,
    include: [
      {
        model: db.Tutorial,
        as: "tutorials",
      },
    ],
  })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Lỗi khi lấy danh sách Category.",
      });
    });
};

// Tìm một Category theo id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Category.findByPk(id, {
    include: [
      {
        model: db.Tutorial,
        as: "tutorials",
      },
    ],
  })
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Không tìm thấy Category với id=${id}.`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Lỗi khi tìm Category với id=" + id,
      });
    });
};

// Cập nhật Category theo id
exports.update = (req, res) => {
  const id = req.params.id;

  Category.update(req.body, {
    where: { id: id },
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: "Category đã được cập nhật thành công.",
        });
      } else {
        res.send({
          message: `Không thể cập nhật Category với id=${id}. Có thể Category không tồn tại hoặc req.body rỗng!`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Lỗi khi cập nhật Category với id=" + id,
      });
    });
};

// Xóa Category theo id
exports.delete = (req, res) => {
  const id = req.params.id;

  Category.destroy({
    where: { id: id },
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: "Category đã được xóa thành công!",
        });
      } else {
        res.send({
          message: `Không thể xóa Category với id=${id}. Có thể Category không tồn tại!`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Không thể xóa Category với id=" + id,
      });
    });
};

// Xóa tất cả Categories
exports.deleteAll = (req, res) => {
  Category.destroy({
    where: {},
    truncate: false,
  })
    .then((nums) => {
      res.send({ message: `${nums} Categories đã được xóa thành công!` });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Lỗi khi xóa tất cả Categories.",
      });
    });
};
