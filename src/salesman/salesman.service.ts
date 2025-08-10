import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSalesmanDto } from './dto/create-salesman.dto';
import { UpdateSalesmanDto } from './dto/update-salesman.dto';
import { handleError } from 'src/utils/success-response';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SalesmanDocument, Salesman } from './schema/salesman.schema';
import { successResponse } from 'src/utils/handle-error';
import * as bcrypt from 'bcrypt'

@Injectable()
export class SalesmanService {
  constructor(
    @InjectModel(Salesman.name) private readonly salesmanModel: Model<SalesmanDocument>,
  ) {}


async create(createSalesmanDto: CreateSalesmanDto) {
  try {
    const username = await this.salesmanModel.findOne({ username: createSalesmanDto.username });
    if (username) {
      throw new ConflictException('Salesman username already exists');
    }

    const email = await this.salesmanModel.findOne({ email: createSalesmanDto.email });
    if (email) {
      throw new ConflictException('Salesman email already exists');
    }

    const phone = await this.salesmanModel.findOne({ phone: createSalesmanDto.phone });
    if (phone) {
      throw new ConflictException('Salesman phone already exists');
    }

    if (createSalesmanDto.password) {
      const saltRounds = 10;
      createSalesmanDto.password = await bcrypt.hash(createSalesmanDto.password, saltRounds);
    }

    const salesman = new this.salesmanModel(createSalesmanDto);
    await salesman.save();

    return successResponse(salesman, 201);
  } catch (error) {
    handleError(error);
  }
}


  async findAll() {
    try {
      const salesmans = await this.salesmanModel.find();
      return successResponse(salesmans);
    } catch (error) {
      handleError(error);
    }
  }

  async findOne(id: string) {
    try {
      const salesman = await this.salesmanModel.findById(id);
      if (!salesman) {
        throw new NotFoundException('Salesman not found');
      }
      return successResponse(salesman);
    } catch (error) {
      handleError(error);
    }
  }

async update(id: string, updateSalesmanDto: UpdateSalesmanDto) {
  try {
    const salesman = await this.salesmanModel.findById(id);
    if (!salesman) {
      throw new NotFoundException('Salesman not found');
    }
    const username = await this.salesmanModel.findOne({ username: updateSalesmanDto.username });
    if (username) {
      throw new ConflictException('Salesman username already exists');
    }

    const email = await this.salesmanModel.findOne({ email: updateSalesmanDto.email });
    if (email) {
      throw new ConflictException('Salesman email already exists');
    }

    const phone = await this.salesmanModel.findOne({ phone: updateSalesmanDto.phone });
    if (phone) {
      throw new ConflictException('Salesman phone already exists');
    }

    if (updateSalesmanDto.password) {
      const saltRounds = 10;
      updateSalesmanDto.password = await bcrypt.hash(updateSalesmanDto.password, saltRounds);
    }

    Object.assign(salesman, updateSalesmanDto);
    await salesman.save();

    return successResponse(salesman);
  } catch (error) {
    handleError(error);
  }
}


  async remove(id: string) {
    try {
      const salesman = await this.salesmanModel.findByIdAndDelete(id);
      if (!salesman) {
        throw new NotFoundException('Salesman not found');
      }
      return successResponse({ message: 'Deleted successfully' });
    } catch (error) {
      handleError(error);
    }
  }
}
