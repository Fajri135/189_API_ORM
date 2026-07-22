const { DESCRIBE } = require("sequelize/lib/query-types");

module.exports = (sequelize, DataTypes) => {
  const Komik = sequelize.define("komik", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING,
    },
    description: {
      type: DataTypes.STRING,
    },
    author: {
      type: DataTypes.STRING,
    }
  });

  return Komik;
};