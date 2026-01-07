import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeedService implements OnModuleInit {
    constructor(private usersService: UsersService) { }

    async onModuleInit() {
        await this.seedAdminUser();
    }

    private async seedAdminUser() {
        const adminEmail = 'admin@pokemon.com';
        const existingAdmin = await this.usersService.findByEmail(adminEmail);

        if (!existingAdmin) {
            const admin = await this.usersService.create(adminEmail, 'admin123');
            await this.usersService.updateUser(admin._id.toString(), {
                role: 'ADMIN',
                isEmailVerified: true,
            });
            console.log('Admin user created: admin@pokemon.com / admin123');
        }
    }
}
