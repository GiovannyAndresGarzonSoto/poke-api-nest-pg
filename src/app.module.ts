import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { databaseConfig } from './config/database.config'
import { AuthModule } from './auth/auth.module'
import { TypesModule } from './types/types.module'
import { GroupsModule } from './groups/groups.module'
import { AbilitiesModule } from './abilities/abilities.module'
import { ClassesModule } from './classes/classes.module'
import { MovesModule } from './moves/moves.module'
import { PokemonModule } from './pokemon/pokemon.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(databaseConfig()),
    AuthModule,
    TypesModule,
    GroupsModule,
    AbilitiesModule,
    ClassesModule,
    MovesModule,
    PokemonModule,
  ],
})
export class AppModule {}
