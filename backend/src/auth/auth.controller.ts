import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth') // <--- ეს ნიშნავს, რომ ყველა გზა იწყება /auth-ით
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('register') // <--- ეს ემატება ზედას, ანუ გამოდის /auth/register
    async register(@Body() body: any) {
        return this.authService.register(body.email, body.password);
    }
}