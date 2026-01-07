import { Controller, Get, Post, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PokemonsService } from './pokemons.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('pokemons')
@Controller('pokemons')
export class PokemonsController {
    constructor(private pokemonsService: PokemonsService) { }

    @Get('public')
    getPublicEndpoint() {
        return { message: 'This is a public endpoint, no auth required' };
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    async getUserPokemons(@Request() req) {
        return this.pokemonsService.findByUserId(req.user.userId);
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    async createPokemon(@Request() req, @Body() createPokemonDto: CreatePokemonDto) {
        return this.pokemonsService.create(
            req.user.userId,
            createPokemonDto.name,
            createPokemonDto.type,
        );
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    async deletePokemon(@Param('id') id: string, @Request() req) {
        return this.pokemonsService.delete(id, req.user.userId);
    }

    @Get('admin/all')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiBearerAuth()
    async getAllPokemons() {
        return this.pokemonsService.findAll();
    }
}
