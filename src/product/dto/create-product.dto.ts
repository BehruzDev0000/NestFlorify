import { isNotEmpty, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    name:string

    @IsString()
    description:string

    @IsNotEmpty()
    @IsNumber()
    price:number

    @IsNotEmpty()
    @IsString()
    color:string

    @IsNotEmpty()
    @IsNumber()
    quantity:number

    @IsNotEmpty()
    @IsString()
    category_id:string

    @IsNotEmpty()
    @IsString()
    salesman_id:string
}
