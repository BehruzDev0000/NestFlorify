import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { handleError } from 'src/utils/success-response';
import { InjectModel } from '@nestjs/mongoose';
import { Product, ProductDocument } from './schema/product.schema';
import { Model } from 'mongoose';
import { successResponse } from 'src/utils/handle-error';

@Injectable()
export class ProductService {
  constructor(@InjectModel(Product.name) private readonly productModel:Model<ProductDocument>){}
  async create(createProductDto: CreateProductDto) {
    try {
      const product= await this.productModel.create(createProductDto)
      await product.save()
      return successResponse(product,201)
    } catch (error) {
      handleError(error)
    }
  }

  async findAll() {
    try {
      const products=await this.productModel.find().populate('category_id').populate('salesman_id')
      return successResponse(products)
    } catch (error) {
      handleError(error)
    }
  }

  async findOne(id: string) {
    try {
      const product = await this.productModel.findById(id).populate('category_id').populate('salesman_id')
      if(!product){
        throw new NotFoundException('Product not found')
      }
      return successResponse(product)
    } catch (error) {
      handleError(error)
    }
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    try {
      const product = await this.productModel.findByIdAndUpdate(id,updateProductDto,{new:true})
      if(!product){
        throw new NotFoundException('Product not found')
      }
      await product.save()
      return successResponse(product)
    } catch (error) {
      handleError(error)
    }
  }

  async remove(id: string) {
    try {
      const product = await this.productModel.findByIdAndDelete(id)
      if(!product){
        throw new NotFoundException('Product not found')
      }
      return successResponse({})
    } catch (error) {
      handleError(error)
    }
  }
}
