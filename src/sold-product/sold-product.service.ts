import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSoldProductDto } from './dto/create-sold-product.dto';
import { UpdateSoldProductDto } from './dto/update-sold-product.dto';
import { InjectModel } from '@nestjs/mongoose';
import { SoldProduct, SoldProductDocument } from './schema/sold-product.schema';
import { Product, ProductDocument } from 'src/product/schema/product.schema';
import { Model } from 'mongoose';
import { successResponse } from 'src/utils/handle-error';
import { handleError } from 'src/utils/success-response';

@Injectable()
export class SoldProductService {
  constructor(
    @InjectModel(SoldProduct.name) private readonly soldProductModel: Model<SoldProductDocument>,
    @InjectModel(Product.name) private readonly productModel: Model<ProductDocument>,
  ) {}

async create(createSoldProductDto: CreateSoldProductDto) {
  try {
    const { quantity, product_id, client_id } = createSoldProductDto;
    

    const product = await this.productModel.findById(product_id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const total_price = Number(product.price) * Number(quantity);
    if (Number.isNaN(total_price)) {
      throw new Error('Invalid price or quantity');
    }

    const soldProduct = new this.soldProductModel({
      product_id,
      client_id,
      quantity,
      total_price,
    });

    const savedProduct = await soldProduct.save();

   
    return successResponse(savedProduct, 201);
  } catch (error) {
    console.error('Error creating sold product:', error);
    handleError(error);
  }
}

  async findAll() {
    try {
      const products = await this.soldProductModel.find().populate('product_id').populate('client_id');

      return successResponse(products);
    } catch (error) {
      handleError(error);
    }
  }

  async findOne(id: string) {
    try {
      const product = await this.soldProductModel
        .findById(id)
        .populate('product_id')
        .populate('client_id');

      if (!product) {
        throw new NotFoundException('Sold Product not found');
      }

      return successResponse(product);
    } catch (error) {
      handleError(error);
    }
  }
async update(id: string, updateSoldProductDto: UpdateSoldProductDto) {
  try {
    const { quantity, product_id, client_id } = updateSoldProductDto;
    
    const product = await this.productModel.findById(product_id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const total_price = Number(product.price) * Number(quantity);
    if (Number.isNaN(total_price)) {
      throw new Error('Invalid price or quantity');
    }

    const updateData = {
      product_id,
      client_id,
      quantity,
      total_price,
    };

    const soldproduct = await this.soldProductModel.findByIdAndUpdate(
      id, 
      updateData, 
      { new: true }
    );
    
    if (!soldproduct) {
      throw new NotFoundException('SoldProduct not found');
    }
    
    return successResponse(soldproduct);
  } catch (error) {
    handleError(error);
  }
}
  async remove(id: string) {
    try {
      const product = await this.soldProductModel.findByIdAndDelete(id);

      if (!product) {
        throw new NotFoundException('Sold Product not found');
      }

      return successResponse({ message: 'Deleted successfully' });
    } catch (error) {
      handleError(error);
    }
  }
}
