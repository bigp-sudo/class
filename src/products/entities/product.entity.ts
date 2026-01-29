import { Table, Model, PrimaryKey, AutoIncrement, Column, DataType, AllowNull } from "sequelize-typescript";

@Table({ tableName: 'product' })
export class Product extends Model<Product> {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    declare id: number;

    @Column(DataType.STRING)
    name: string;

    @Column(DataType.DECIMAL(10, 2))
    price: number;

    @Column(DataType.STRING)
    img: string;

    @Column(DataType.STRING)
    description: string;

    @Column({ type: DataType.BOOLEAN, allowNull: false })
    isActive: boolean;

}
