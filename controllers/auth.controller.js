const db = require("../models");
const config = require("../config/auth.config");
const User = db.user;
const Role = db.role;
const Op = db.Sequelize.Op;
var jwt = require("jsonwebtoken");
var bcrypt = require("bcryptjs");
const md5 = require("md5");
const { QueryTypes } = require("sequelize");

// Đăng ký người dùng mới
exports.signup = (req, res) => {
  // Tạo user mới
  User.create({
    username: req.body.username,
    email: req.body.email,
    password: bcrypt.hashSync(req.body.password, 8),
  })
    .then((user) => {
      res.status(200).send({
        message: "Đăng ký tài khoản thành công!",
      });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Đã xảy ra lỗi khi đăng ký tài khoản.",
      });
    });
};

exports.signin = (req, res) => {
  const msv = req.body.username;
  const pwd = req.body.password;
  let strQuery = "select * from users where username=:username";
  db.sequelize
    .query(strQuery, {
      replacements: { username: msv },
      type: QueryTypes.SELECT,
      nest: true,
    })
    .then((data) => {
      if (!data[0]) {
        return res.status(403).send({ message: "Sai tài khoản." });
      }

      const user = data[0];
      console.log(user);
      // So sánh password bằng bcrypt
      if (!bcrypt.compareSync(pwd, user.password)) {
        return res.status(403).send({ message: "Sai mật khẩu." });
      }

      // Nếu đúng thì cấp token
      const token = jwt.sign({ User: user }, config.secret, {
        expiresIn: 86400,
      });
      user.token = token;
      res.status(200).send({ User: user, accessToken: token });
    });
};
