import { Module } from '@nestjs/common';
import { SalesmanService } from './salesman.service';
import { SalesmanController } from './salesman.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Salesman, SalesmanSchema } from './schema/salesman.schema';

@Module({
  imports:[
    MongooseModule.forFeature([{name:Salesman.name,schema:SalesmanSchema}])
  ],
  controllers: [SalesmanController],
  providers: [SalesmanService],
})
export class SalesmanModule {}
