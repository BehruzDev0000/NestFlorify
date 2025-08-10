import { Schema,Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { SchemaFactory } from "@nestjs/mongoose";
export type ClientDocument=HydratedDocument<Client>
@Schema({timestamps:true})
export class Client {
@Prop({required:true,unique:true})
name:string

@Prop({required:true,unique:true})
phone_number:string

@Prop({required:true})
adress:string

@Prop({required:true})
password:string
}
export const ClientSchema=SchemaFactory.createForClass(Client);