import { ApiProperty } from '@nestjs/swagger';
import { CreateDogDto } from './create-dog.dto';
import { IsString } from 'class-validator';

export class DogDto extends CreateDogDto {
  @ApiProperty({
    description: 'O ID único do cachorro',
    example: '987e6543-e21b-12d3-a456-426614174000',
  })
  @IsString()
  id: string;
}
