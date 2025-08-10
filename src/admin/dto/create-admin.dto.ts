import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { AdminRole } from "../schemas/admin.schema";

export class CreateAdminDto {
    @IsNotEmpty()
    @IsString()
    username:string

    @IsNotEmpty()
    @IsString()
    email:string

    @IsNotEmpty()
    @IsString()
    phone_number:string

    @IsNotEmpty()
    @IsString()
    password:string

    @IsEnum(AdminRole, {
    message: `Ruxsat etilgan rollar: ${Object.values(AdminRole).join(', ')}`,
  })
  role: AdminRole;
}
