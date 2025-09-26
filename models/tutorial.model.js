// models/tutorial.model.js
module.exports = (sequelize, Sequelize) => {
  const Tutorial = sequelize.define(
    "tutorials",
    {
      id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Tutorial title can not be empty!",
          },
          notNull: {
            args: true,
            msg: "Please enter tutorial title!",
          },
        },
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      content: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      published: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      categoryId: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: "categories",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    },
    {
      timestamps: true, // thêm createdAt, updatedAt
      tableName: "tutorials",
    }
  );

  // Quan hệ (một Tutorial thuộc về một Category)
  Tutorial.associate = (models) => {
    Tutorial.belongsTo(models.Category, {
      foreignKey: "categoryId",
      as: "category",
    });
  };

  return Tutorial;
};
