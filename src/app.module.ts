import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CartModule } from './cart/cart.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { Product } from './products/entities/product.entity';

@Module({
  imports: [ProductsModule, SequelizeModule.forRoot({
    dialect: 'postgres',
    host: "localhost",
    schema: "public",
    port: 5432,
    username: "postgres",
    password: "1234",
    database: "mydb",
    autoLoadModels: true,
    synchronize: true,
    logging: false,
    models: [
      Product
    ]

}),  ProductsModule],
controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

