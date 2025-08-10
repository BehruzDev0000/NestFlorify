import { ConflictException, Injectable, NotFoundException,OnModuleInit } from '@nestjs/common';
import { SuperAdminService } from './superadmin.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { InjectModel } from '@nestjs/mongoose';
import { AdminDocument } from './schemas/admin.schema';
import { Admin } from './schemas/admin.schema';
import { Model } from 'mongoose';
import { successResponse } from 'src/utils/handle-error';
import { handleError } from 'src/utils/success-response';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Admin.name) private readonly adminModel:Model<AdminDocument>,
    private readonly superAdminService: SuperAdminService
  ){}
   async onModuleInit() {
    await this.superAdminService.createSuperAdminIfNotExists();
  }
async create(createAdminDto: CreateAdminDto) {
  try {
    const superadmin = await this.adminModel.findOne({role:createAdminDto.role})
    if(superadmin?.role==='superadmin'){
      throw new ConflictException('Superadmin already exists')
    }
    const username = await this.adminModel.findOne({ username: createAdminDto.username });
    if (username) {
      throw new ConflictException('Username already exists');
    }
    const email = await this.adminModel.findOne({ email: createAdminDto.email });
    if (email) {
      throw new ConflictException('Email already exists');
    }
    const phoneNumber = await this.adminModel.findOne({ phone_number: createAdminDto.phone_number });
    if (phoneNumber) {
      throw new ConflictException('Phone number already exists');
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(createAdminDto.password, saltRounds);

    const adminData = {
      ...createAdminDto,
      password: hashedPassword,
    };

    const admin = new this.adminModel(adminData);
    await admin.save();
    return successResponse(admin, 201);
  } catch (error) {
    handleError(error);
  }
}


  async findAll() {
    try {
      const admins = await this.adminModel.find()
      return successResponse(admins)
    } catch (error) {
      handleError(error)
    }
  }

  async findOne(id: string) {
    try {
      const admin = await this.adminModel.findById(id)
    if(!admin){
      throw new NotFoundException('Admin not found')
    }
    return successResponse(admin)
    } catch (error) {
      handleError(error)
    }
  }


async update(id: string, updateAdminDto: UpdateAdminDto) {
  try {
    const admin = await this.adminModel.findById(id);
    if (!admin) {
      throw new NotFoundException('Admin not found');
    }
 const username = await this.adminModel.findOne({ username: updateAdminDto.username });
    if (username) {
      throw new ConflictException('Username already exists');
    }
    const email = await this.adminModel.findOne({ email: updateAdminDto.email });
    if (email) {
      throw new ConflictException('Email already exists');
    }
    const phoneNumber = await this.adminModel.findOne({ phone_number: updateAdminDto.phone_number });
    if (phoneNumber) {
      throw new ConflictException('Phone number already exists');
    }
    if (updateAdminDto.password) {
      const saltRounds = 10;
      updateAdminDto.password = await bcrypt.hash(updateAdminDto.password, saltRounds);
    }

    Object.assign(admin, updateAdminDto);
    await admin.save();

    return successResponse(admin);
  } catch (error) {
    handleError(error);
  }
}


  async remove(id: string) {
   try {
    const admin = await this.adminModel.findByIdAndDelete(id)
    if(!admin){
      throw new NotFoundException('Admin not found')
    }

    return successResponse({})
   } catch (error) {
    handleError(error)
   }
  }
}
