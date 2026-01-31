import { Injectable, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService) { }
    // 1. ვამოწმებთ არსებობს თუ არა ასეთი მეილი
    async register(email: string, pass: string) {
        const existingUser = await this.prisma.user.findUnique({ where: { email } })
        if (existingUser) {
            throw new ConflictException('User already exists')
        }
        // 2.გამოიყენება მომხმარებლის პაროლის უსაფრთხოდ შესანახად
        const hashedPassword = await bcrypt.hash(pass, 10)
        const isMathced = await bcrypt.compare(pass, hashedPassword)
        if (!isMathced) {
            throw new BadRequestException("Invalid Credentials")
        }
        return this.prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            },
        });
    }
}
