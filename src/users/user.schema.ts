import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class User extends Document {
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ default: 'USER' })
    role: string;

    @Prop({ default: false })
    isEmailVerified: boolean;

    @Prop()
    emailVerificationCode: string;

    @Prop()
    twoFaCode: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
