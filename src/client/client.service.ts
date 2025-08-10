import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Client, ClientDocument } from './schema/client.schema';
import { Model } from 'mongoose';
import { successResponse } from 'src/utils/handle-error';
import { handleError } from 'src/utils/success-response';
import * as bcrypt from 'bcrypt';
@Injectable()
export class ClientService {
  constructor(@InjectModel(Client.name) private readonly clientModel:Model<ClientDocument>
){}
async create(createClientDto: CreateClientDto) {
  try {
    const clientname = await this.clientModel.findOne({ name: createClientDto.name });
    if (clientname) {
      throw new ConflictException('Client name already exists');
    }

    const phoneNumber = await this.clientModel.findOne({ phone_number: createClientDto.phone_number });
    if (phoneNumber) {
      throw new ConflictException('Phone number already exists');
    }

    if (createClientDto.password) {
      const saltRounds = 10;
      createClientDto.password = await bcrypt.hash(createClientDto.password, saltRounds);
    }

    const client = new this.clientModel(createClientDto);
    await client.save();

    return successResponse(client, 201);
  } catch (error) {
    handleError(error);
  }
}
  async findAll() {
    try {
      const clients=await this.clientModel.find()
      return successResponse(clients)
    } catch (error) {
      handleError(error)
    }
  }

  async findOne(id: string) {
    try {
      const client= await this.clientModel.findById(id)
    if(!client){
      throw new NotFoundException('Client not found')
    }
    return successResponse(client)
    } catch (error) {
      handleError(error)
    }
  }


async update(id: string, updateClientDto: UpdateClientDto) {
  try {
    const client = await this.clientModel.findById(id);
    if (!client) {
      throw new NotFoundException('Client not found');
    }
    const clientname = await this.clientModel.findOne({ name: updateClientDto.name });
    if (clientname) {
      throw new ConflictException('Client name already exists');
    }

    const phoneNumber = await this.clientModel.findOne({ phone_number: updateClientDto.phone_number });
    if (phoneNumber) {
      throw new ConflictException('Phone number already exists');
    }

    if (updateClientDto.password) {
      const saltRounds = 10;
      updateClientDto.password = await bcrypt.hash(updateClientDto.password, saltRounds);
    }

    Object.assign(client, updateClientDto);
    await client.save();

    return successResponse(client);
  } catch (error) {
    handleError(error);
  }
}

  async remove(id: string) {
    try {
       const client= await this.clientModel.findByIdAndDelete(id)
    if(!client){
      throw new NotFoundException('Client not found')
    }
    return successResponse({})
    } catch (error) {
      handleError(error)
    }
  }
}
