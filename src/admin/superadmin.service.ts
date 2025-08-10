import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Admin, AdminDocument } from './schemas/admin.schema'
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SuperAdminService {
  constructor(@InjectModel(Admin.name) private adminModel: Model<AdminDocument>) {}

  async createSuperAdminIfNotExists() {
    const existing = await this.adminModel.findOne({ role: 'superadmin' });
    if (!existing) {
      const hashedPassword = await bcrypt.hash(String(process.env.password), 10);
      const superAdminData = {
        username: process.env.username,
        email: process.env.email,
        password: hashedPassword,
        phone_number:process.env.number,
        role: 'superadmin',
        isActive: true,
      };
      const superAdmin = new this.adminModel(superAdminData);
      await superAdmin.save();
      console.log('Superadmin yaratildi');
    } 
  }
}
