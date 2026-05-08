import * as jwt from 'jsonwebtoken';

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
     *
     * Nota: Em um ambiente real, o secret deve ser carregado de variáveis de ambiente.
     */
    constructor(secret: string) {
        this.secret = secret;
    }

    /**
     * Gera um novo token JWT para o usuário.
     * @param userId O ID do usuário a ser incluído no payload.
     * @returns O token JWT gerado como string.
     */
    generateToken(userId: number): string {
        const payload: JwtPayload = {
            sub: String(userId),
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // Expira em 24 horas
        };

        const token = jwt.sign(
            payload,
            this.secret,
            { expiresIn: '24h' }
        );

        return token;
    }

    /**
     * (Opcional) Função para verificar o token (não implementada aqui, mas essencial).
     */
    verifyToken(token: string): JwtPayload | null {
        try {
            const payload = jwt.verify(token, this.secret);
            return payload;
        } catch (error) {
            console.error('Erro ao verificar token:', error);
            return null;
        }
    }
}
