import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pokemon } from './pokemon.schema';

@Injectable()
export class PokemonsService {
    constructor(@InjectModel(Pokemon.name) private pokemonModel: Model<Pokemon>) { }

    async create(userId: string, name: string, type: string) {
        const pokemon = new this.pokemonModel({
            name,
            type,
            userId,
        });
        return pokemon.save();
    }

    async findByUserId(userId: string) {
        return this.pokemonModel.find({ userId }).exec();
    }

    async findById(id: string) {
        const pokemon = await this.pokemonModel.findById(id).exec();
        if (!pokemon) {
            throw new NotFoundException('Pokemon not found');
        }
        return pokemon;
    }

    async delete(id: string, userId: string) {
        const pokemon = await this.findById(id);
        if (pokemon.userId !== userId) {
            throw new ForbiddenException('You can only delete your own pokemon');
        }
        await this.pokemonModel.findByIdAndDelete(id).exec();
        return { message: 'Pokemon deleted' };
    }

    async findAll() {
        return this.pokemonModel.find().exec();
    }
}
