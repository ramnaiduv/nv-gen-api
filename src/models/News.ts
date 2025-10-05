import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/sequelize";

interface NewsAttributes {
  id: number;
  title: string;
  description: string | null;
  url: string;
  publishedAt: Date;
  content: string | null;
  summary: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface NewsCreationAttributes extends Optional<NewsAttributes, "id" | "summary" | "createdAt" | "updatedAt"> {}

export class News extends Model<NewsAttributes, NewsCreationAttributes> implements NewsAttributes {
  public id!: number;
  public title!: string;
  public description!: string | null;
  public url!: string;
  public publishedAt!: Date;
  public content!: string | null;
  public summary!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

News.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: new DataTypes.TEXT(),
      allowNull: false,
    },
    description: {
      type: new DataTypes.TEXT(),
      allowNull: true,
    },
    url: {
      type: new DataTypes.STRING(500),
      allowNull: false,
      unique: true,
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    content: {
      type: new DataTypes.TEXT(),
      allowNull: true,
    },
    summary: {
      type: new DataTypes.TEXT(),
      allowNull: true,
    },
  },
  {
    tableName: "news",
    sequelize,
  }
);