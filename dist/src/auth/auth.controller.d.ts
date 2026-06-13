import { LogoutDto } from './dto/logout.dto.js';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { Role } from '@prisma/client';
import { RefreshDto } from './dto/refresh.dto.js';
type SafeUser = {
    id: string;
    email: string;
    role: Role;
};
type AuthRequest = {
    user: SafeUser;
};
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        id: string;
        email: string;
        role: import("@prisma/client").$Enums.Role;
        createdAt: Date;
    }>;
    login(req: AuthRequest): Promise<{
        user: {
            id: string;
            email: string;
            role: import("@prisma/client").$Enums.Role;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(dto: RefreshDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(dto: LogoutDto): Promise<void>;
    me(req: AuthRequest): SafeUser;
}
export {};
