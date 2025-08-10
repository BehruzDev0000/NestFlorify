import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { Client } from "src/client/schema/client.schema";
import { Product } from "src/product/schema/product.schema";

export type SoldProductDocument=HydratedDocument<SoldProduct>
@Schema({timestamps:true})
export class SoldProduct {
    @Prop({required:true,type:Types.ObjectId,ref:Product.name})
    product_id:Product

    @Prop({required:true,type:Types.ObjectId,ref:Client.name})
    client_id:Client

    @Prop({required:true})
    quantity:number
    
    @Prop({required:true})
    total_price:number
}
export const SoldProductSchema=SchemaFactory.createForClass(SoldProduct)