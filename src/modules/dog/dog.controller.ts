import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { DogService } from './dog.service';
import { CreateDogDto } from './dtos/create-dog.dto';
import { UpdateDogDto } from './dtos/update-dog.dto';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { DogDto } from './dtos/dog.dto';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Criar um novo cachorro',
    description:
      'Rota responsável pela regra de criação de um novo cachorro dento do sistema.',
  })
  @ApiCreatedResponse({ description: 'Cachorro criado', type: DogDto })
  create(@Body() createDogDto: CreateDogDto) {
    return this.dogService.create(createDogDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Lista todos os cachorros' })
  @ApiOkResponse({ description: 'Lista de cachorros', type: [DogDto] })
  findAll() {
    return this.dogService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Busca um cachorro' })
  @ApiOkResponse({ description: 'Cachorro encontrado', type: DogDto })
  @ApiNotFoundResponse({ description: 'Cachorro não encontrado' })
  findOne(@Param('id') id: string) {
    return this.dogService.findOne(+id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Atualiza um cachorro',
    description: 'Atualiza o cachorro enviado por parâmetro',
  })
  @ApiNoContentResponse({ description: 'Cachorro atualizado' })
  @ApiNotFoundResponse({ description: 'Cachorro não encontrado' })
  update(@Param('id') id: string, @Body() updateDogDto: UpdateDogDto) {
    return this.dogService.update(+id, updateDogDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Deleta um cachorro',
    description: 'Deleta o cachorro enviado por parâmetro',
  })
  @ApiNoContentResponse({ description: 'Cachorro deletado' })
  @ApiNotFoundResponse({ description: 'Cachorro não encontrado' })
  remove(@Param('id') id: string) {
    return this.dogService.remove(+id);
  }
}
