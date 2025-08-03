import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class CreateCatDto {
  @ApiProperty({
    description: 'O nome do gato',
    example: 'Whiskers',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'A idade do gato em anos',
    example: 3,
  })
  @IsInt()
  @IsPositive()
  age: number;

  @ApiProperty({
    description: 'A raça do gato',
    example: 'Siamês',
  })
  @IsString()
  @IsNotEmpty()
  breed: string;
}
