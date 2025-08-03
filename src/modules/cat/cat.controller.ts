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
import { CatService } from './cat.service';
import { CreateCatDto } from './dtos/create-cat.dto';
import { UpdateCatDto } from './dtos/update-cat.dto';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CatDto } from './dtos/cat.dto';

@ApiTags('Gatos')
@Controller('cats')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Criar um novo gato',
    description:
      'Rota responsável pela regra de criação de um novo Gato dento do sistema.',
  })
  @ApiCreatedResponse({ description: 'Gato criado', type: CatDto })
  create(@Body() createCatDto: CreateCatDto) {
    return this.catService.create(createCatDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Lista todos os gatos' })
  @ApiOkResponse({ description: 'Lista de gatos', type: [CatDto] })
  findAll() {
    return this.catService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Busca um gato' })
  @ApiOkResponse({ description: 'Gato encontrado', type: CatDto })
  @ApiNotFoundResponse({ description: 'Gato não encontrado' })
  findOne(@Param('id') id: string) {
    return this.catService.findOne(+id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Atualiza um gato' })
  @ApiNoContentResponse({ description: 'Gato atualizado' })
  @ApiNotFoundResponse({ description: 'Gato não encontrado' })
  update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto) {
    return this.catService.update(+id, updateCatDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deleta um gato' })
  @ApiNoContentResponse({ description: 'Gato deletado' })
  @ApiNotFoundResponse({ description: 'Gato não encontrado' })
  remove(@Param('id') id: string) {
    return this.catService.remove(+id);
  }
}
