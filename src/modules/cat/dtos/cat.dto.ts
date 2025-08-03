import { ApiProperty } from '@nestjs/swagger';
import { CreateCatDto } from './create-cat.dto';
import { IsString } from 'class-validator';

export class CatDto extends CreateCatDto {
  @ApiProperty({
    description: 'O ID único do gato',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  id: string;
}
