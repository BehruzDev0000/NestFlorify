import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateSoldProductDto {
    @IsNotEmpty()
    @IsString()
    product_id:string

    @IsNotEmpty()
    @IsString()
    client_id:string

    @IsNotEmpty()
    @IsNumber()
    quantity:number
}
