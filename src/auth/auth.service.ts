import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { EmailService } from '../email/email.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
        private emailService: EmailService,
    ) { }

    async register(email: string, password: string) {
        const existingUser = await this.usersService.findByEmail(email);
        if (existingUser) {
            throw new UnauthorizedException('Email already exists');
        }

        const verificationCode = this.generateCode();
        const user = await this.usersService.create(email, password);
        await this.usersService.updateUser(user._id.toString(), {
            emailVerificationCode: verificationCode,
        });

        await this.emailService.sendVerificationEmail(email, verificationCode);

        return { message: 'User registered. Check your email for verification code.' };
    }

    async verifyEmail(email: string, code: string) {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        if (user.emailVerificationCode !== code) {
            throw new UnauthorizedException('Invalid verification code');
        }

        await this.usersService.updateUser(user._id.toString(), {
            isEmailVerified: true,
            emailVerificationCode: undefined,
        });

        return { message: 'Email verified successfully' };
    }

    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        if (!user.isEmailVerified) {
            throw new UnauthorizedException('Email not verified');
        }

        const twoFaCode = this.generateCode();
        await this.usersService.updateUser(user._id.toString(), {
            twoFaCode: twoFaCode,
        });

        await this.emailService.send2FAEmail(email, twoFaCode);

        return { message: '2FA code sent to your email' };
    }

    async verify2FA(email: string, code: string) {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        if (user.twoFaCode !== code) {
            throw new UnauthorizedException('Invalid 2FA code');
        }

        await this.usersService.updateUser(user._id.toString(), {
            twoFaCode: undefined,
        });

        const payload = { sub: user._id.toString(), email: user.email, role: user.role };
        const token = this.jwtService.sign(payload);

        return { access_token: token };
    }

    private generateCode(): string {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
}
