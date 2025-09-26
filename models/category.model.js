// models/category.model.js
module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define(
    "categories",
    {
      id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: {
          args: true,
          msg: "Category name already in use!",
        },
        validate: {
          notEmpty: {
            args: true,
            msg: "Category name can not be empty!",
          },
          notNull: {
            args: true,
            msg: "Please enter category name!",
          },
        },
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
    },
    {
      timestamps: true, // thêm createdAt, updatedAt
      tableName: "categories",
    }
  );

  // Quan hệ (một Category có nhiều Tutorial)
  Category.associate = (models) => {
    Category.hasMany(models.Tutorial, {
      foreignKey: "categoryId",
      as: "tutorials",
    });
  };

  return Category;
};
