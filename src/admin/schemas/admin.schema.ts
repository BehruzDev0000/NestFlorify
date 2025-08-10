import { Prop, Schema } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { SchemaFactory } from "@nestjs/mongoose";
export enum AdminRole{
    ADMIN='admin',
    SUPERADMIN='superadmin'
}
export type AdminDocument=HydratedDocument<Admin>
@Schema({timestamps:true,toJSON:{virtuals:true}})
export class Admin{
@Prop({required:true,unique:true})
username:string

@Prop({required:true,unique:true})
email:string

@Prop({required:true,unique:true})
phone_number:string

@Prop({required:true})
password:string

@Prop({
    type:String,
    enum:AdminRole,
    default:AdminRole.ADMIN
})
role:string
}
export const AdminSchema=SchemaFactory.createForClass(Admin);