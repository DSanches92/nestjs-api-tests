import { Module } from '@nestjs/common';
import { CatModule } from './modules/cat/cat.module';
import { DogModule } from './modules/dog/dog.module';

@Module({
  imports: [CatModule, DogModule],
})
export class AppModule {}
