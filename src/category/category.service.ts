import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { handleError } from 'src/utils/success-response';
import { Model } from 'mongoose';
import { CategoryDocument } from './schema/category.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Category } from './schema/category.schema';
import { successResponse } from 'src/utils/handle-error';
import { MongoError } from 'mongodb';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category.name) private readonly categoryModel:Model<CategoryDocument>
  ){}
  async create(createCategoryDto: CreateCategoryDto) {
    try {
      const categoryName = await this.categoryModel.findOne({name:createCategoryDto.name})
      if(categoryName){
        throw new ConflictException('Name already exists')
      }
      const category= await this.categoryModel.create(createCategoryDto)
      await category.save()
      return successResponse(category,201)
    } catch (error) {
      handleError(error)
    }
  }

  async findAll() {
   try {
    const categories = await this.categoryModel.find()
    return successResponse(categories)
   } catch (error) {
    handleError(error)
   }
  }

  async findOne(id: string) {
   try {
    const category = await this.categoryModel.findById(id)
    if(!category){
      throw new NotFoundException('Category not found')
    }
    return successResponse(category)
   } catch (error) {
    handleError(error)
   }
  }

async update(id: string, updateCategoryDto: UpdateCategoryDto) {
  try {
    
    if (updateCategoryDto.name) {
      const exists = await this.categoryModel.findOne({ name: updateCategoryDto.name });

      if (exists && exists._id.toString() !== id) {
        throw new ConflictException('Category name already exists');
      }
    }

    const category = await this.categoryModel.findByIdAndUpdate(id, updateCategoryDto, { new: true });
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return successResponse(category);
  } catch (error) {
     handleError(error); 
  }
}



  async remove(id: string) {
   try {
    const category = await this.categoryModel.findByIdAndDelete(id)
    if(!category){
      throw new NotFoundException('Category not found')
    }
    return successResponse({})
   } catch (error) {
    handleError(error)
   }
  }
}
