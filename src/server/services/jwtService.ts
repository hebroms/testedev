import * as jwt from 'jsonwebtoken';
import { User } from '../types/user'; // Assumindo que existe um tipo de usuário, ajuste o caminho conforme a estrutura real do projeto.

// Definição da interface para os dados que serão retornados (opcional, mas boa prática)
interface JwtPayload extends Record<string, any> {
    sub: string; // Subject (ID do usuário)
    iat: number;
    exp: number;
}

/**
 * Serviço responsável pela geração e verificação de JSON Web Tokens (JWT).
 */
export class JwtService {
    private readonly secret: string;

    /**
     * Construtor do serviço.
     * @param secret A chave secreta usada para assinar os tokens.
     */
    constructor(secret: string) {
        if (!secret) {
            throw new Error("A secret key deve ser fornecida para o JwtService.");
        }
        this.secret = secret;
    }

    /**
     * Gera um novo token JWT.
     * @param payload Os dados a serem incluídos no token (claims).
     * @param expiresIn O tempo de expiração do token (ex: '1h', '7d').
     * @returns O token JWT gerado como string.
     */
    generateToken(payload: JwtPayload, expiresIn: string = '1h'): string {
        const token = jwt.sign({
            sub: payload.sub,
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (60 * 60),
            ...payload
        }, this.secret, {
            expiresIn: expiresIn
        });
        return token;
    }

    /**
     * Verifica a validade de um token JWT.
     * @param token O token JWT a ser verificado.
     * @returns O payload decodificado se o token for válido.
     * @throws Error Se o token for inválido, expirado ou tiver uma assinatura incorreta.
     */
    verifyToken(token: string): JwtPayload {
        try {
            const decoded = jwt.verify(token, this.secret);
            return decoded as JwtPayload;
        } catch (error) {
            // Captura erros comuns de JWT (TokenExpiredError, JsonWebTokenError)
            if (error instanceof jwt.TokenExpiredError) {
                throw new Error("Token expirado.");
            }
            if (error instanceof jwt.JsonWebTokenError) {
                throw new Error("Token inválido ou assinatura incorreta.");
            }
            // Outros erros de verificação
            throw new Error("Erro ao verificar o token: " + error.message);
        }
    }
}

// Exporta uma instância do serviço, que será inicializada com a chave secreta do ambiente.
let jwtServiceInstance: JwtService;
/**
 * Função para inicializar e retornar a instância do serviço.
 * Deve ser chamada no setup do servidor (ex: app.ts).
 * @param secret A chave secreta do JWT.
 * @returns Uma instância da classe JwtService.
 */
export function initializeJwtService(secret: string): JwtService {
    if (!jwtServiceInstance) {
        jwtServiceInstance = new JwtService(secret);
    }
    return jwtServiceInstance;
}

// Nota: Em um ambiente real, a inicialização seria feita no arquivo principal do servidor (ex: server.ts/app.ts)
