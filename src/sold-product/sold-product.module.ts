import { Module } from '@nestjs/common';
import { SoldProductService } from './sold-product.service';
import { SoldProductController } from './sold-product.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SoldProduct, SoldProductSchema } from './schema/sold-product.schema'; 
import { Product, ProductSchema } from 'src/product/schema/product.schema';
import { Client, ClientSchema } from 'src/client/schema/client.schema';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SoldProduct.name, schema: SoldProductSchema },
      { name: Product.name, schema: ProductSchema },
      { name: Client.name, schema: ClientSchema }
    ])
  ],
  controllers: [SoldProductController],
  providers: [SoldProductService],
})
export class SoldProductModule {}