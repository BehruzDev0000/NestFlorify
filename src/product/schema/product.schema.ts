import { Prop, Schema } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { SchemaFactory } from "@nestjs/mongoose";
import { Category } from "src/category/schema/category.schema";
import { Salesman } from "src/salesman/schema/salesman.schema";

export type ProductDocument=HydratedDocument<Product>
@Schema({timestamps:true})
export class Product {
    @Prop()
    name:string

    @Prop()
    description:string

    @Prop()
    price:number

    @Prop()
    quantity:number

    @Prop()
    color:string
    
    @Prop({required:true,type:Types.ObjectId,ref:Category.name})
    category_id:Category

    @Prop({required:true,type:Types.ObjectId,ref:Salesman.name})
    salesman_id:Salesman
}
export const ProductSchema=SchemaFactory.createForClass(Product);