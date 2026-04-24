import { IsEmail, IsNotEmpty, IsNumber, IsString, IsDateString, Length, Min } from 'class-validator';

export class CreateEmployeeDto {

    @IsString()
    @IsNotEmpty()
    @Length(2, 100)
    name!: string;

    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @IsNotEmpty()
    @Length(10, 15)
    phone!: string;

    @IsNumber()
    @Min(0)
    salary!: number;

    @IsString()
    @IsNotEmpty()
    department!: string;

    @IsString()
    @IsNotEmpty()
    position!: string;

    @IsDateString()
    @IsNotEmpty()
    joinedDate!: string;
}