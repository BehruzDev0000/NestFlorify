import {  IsNotEmpty, IsOptional, IsPhoneNumber, IsString } from "class-validator";

export class CreateSalesmanDto {
    @IsNotEmpty()
    @IsString()
    username:string

    @IsNotEmpty()
    @IsString()
    full_name:string

    @IsNotEmpty()
    @IsPhoneNumber('UZ')
    phone:string

    @IsNotEmpty()
    @IsString()
    email:string

    @IsNotEmpty()
    @IsString()
    password:string


    @IsOptional()
    @IsString()
    adress?:string
}



