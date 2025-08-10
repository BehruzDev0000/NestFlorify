import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";


export type SalesmanDocument=HydratedDocument<Salesman>
@Schema({timestamps:true})
export class Salesman {
    @Prop({required:true,unique:true})
    username:string

    @Prop({required:true})
    full_name:string

    @Prop({required:true,unique:true})
    phone:string
    @Prop({required:true})
    email:string

    @Prop()
    adress:string

    @Prop({required:true,unique:true})
    password:string
}
export const SalesmanSchema=SchemaFactory.createForClass(Salesman)