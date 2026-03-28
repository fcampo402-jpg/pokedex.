import { Module } from '@nestjs/common';
import { PokemonModule } from './pokemon/pokemon/pokemon.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/pokemon-go'),
    PokemonModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}