import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminModule } from './admin/admin.module';
import { SoldProductModule } from './sold-product/sold-product.module';
import { ClientModule } from './client/client.module';
import { ProductModule } from './product/product.module';
import { CategoryModule } from './category/category.module';
import { SalesmanModule } from './salesman/salesman.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'), 
      }),
    }),
    AdminModule,
    SoldProductModule,
    ClientModule,
    ProductModule,
    CategoryModule,
    SalesmanModule,
  ],
})
export class AppModule {}
