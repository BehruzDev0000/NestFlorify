import { isNotEmpty, IsNotEmpty, IsPhoneNumber, IsString } from "class-validator";

export class CreateClientDto {
    @IsNotEmpty()
    @IsString()
    name:string

    @IsNotEmpty()
    @IsPhoneNumber('UZ')
    phone_number:String

    @IsNotEmpty()
    @IsString()
    adress:string

    @IsNotEmpty()
    @IsString()
    password:string
}
