import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductSchema, Product} from './schema/product.schema';
import { Category, CategorySchema } from 'src/category/schema/category.schema';
import { Salesman, SalesmanSchema } from 'src/salesman/schema/salesman.schema';

@Module({
  imports: [
        MongooseModule.forFeature([
          {name: Product.name,schema:ProductSchema},
          {name:Category.name,schema:CategorySchema},
          {name:Salesman.name,schema:SalesmanSchema}
        ]),
      ],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
