import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
    private transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: '127.0.0.1',
            port: 1025,
            ignoreTLS: true,
        });

        this.transporter.verify((error, success) => {
            if (error) {
                console.log('SMTP Error:', error);
            } else {
                console.log('SMTP Server is ready to send emails');
            }
        });
    }

    async sendVerificationEmail(email: string, code: string) {
        try {
            console.log(`Sending verification email to ${email} with code ${code}`);
            const mailOptions = {
                from: 'noreply@pokemon-api.com',
                to: email,
                subject: 'Code de vérification',
                html: `
        <h1>Bienvenue sur Pokemon API</h1>
        <p>Votre code de vérification est :</p>
        <h2 style="color: #4CAF50;">${code}</h2>
        <p>Entrez ce code pour valider votre compte.</p>
      `,
            };

            const result = await this.transporter.sendMail(mailOptions);
            console.log('Email sent successfully:', result.messageId);
        } catch (error) {
            console.error('Error sending verification email:', error);
            throw error;
        }
    }

    async send2FAEmail(email: string, code: string) {
        try {
            console.log(`Sending 2FA email to ${email} with code ${code}`);
            const mailOptions = {
                from: 'noreply@pokemon-api.com',
                to: email,
                subject: 'Code de connexion 2FA',
                html: `
        <h1>Code de connexion</h1>
        <p>Votre code de connexion est :</p>
        <h2 style="color: #2196F3;">${code}</h2>
        <p>Entrez ce code pour vous connecter.</p>
      `,
            };

            const result = await this.transporter.sendMail(mailOptions);
            console.log('2FA email sent successfully:', result.messageId);
        } catch (error) {
            console.error('Error sending 2FA email:', error);
            throw error;
        }
    }
}
