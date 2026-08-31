export interface LoginInput { email: string; password: string }
export interface RegisterInput extends LoginInput { displayName: string }
export interface AuthUser { id: string; displayName: string; username?: string; avatarUrl?: string }
export class AuthServiceUnavailableError extends Error { constructor() { super('账号服务尚未接入，请使用演示入口浏览前端原型。') } }
export interface AuthService { restoreSession(): Promise<AuthUser | null>; login(input: LoginInput): Promise<AuthUser>; register(input: RegisterInput): Promise<AuthUser>; logout(): Promise<void> }
export const authService: AuthService = { async restoreSession() { return null }, async login() { throw new AuthServiceUnavailableError() }, async register() { throw new AuthServiceUnavailableError() }, async logout() {} }
