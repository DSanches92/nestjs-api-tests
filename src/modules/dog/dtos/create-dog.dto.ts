import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsPositive, IsString } from "class-validator";

export class CreateDogDto {
  @ApiProperty({
    description: 'O nome do cachorro',
    example: 'Rex',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'A idade do cachorro em anos',
    example: 5,
  })
  @IsInt()
  @IsPositive()
  age: number;

  @ApiProperty({
    description: 'A raça do cachorro',
    example: 'Labrador',
  })
  @IsString()
  @IsNotEmpty()
  breed: string;
}
