import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePokemonDto {
    @ApiProperty({ example: 'Pikachu' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Electric' })
    @IsString()
    type: string;
}
