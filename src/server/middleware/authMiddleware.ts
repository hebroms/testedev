import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Definição de tipos para o payload do JWT (ajuste conforme a estrutura real dos seus tokens)
type JwtPayload = {
  userId: string;
  role?: string;
};

interface AuthRequest extends Request {
  user?: JwtPayload;
;
}

/**
 * Middleware para validação do token JWT.
 * Verifica a presença e a validade do token na header Authorization.
 * Se válido, anexa os dados do usuário ao objeto request (req.user).
 *
 * @param req Objeto de requisição Express.
 * @param res Objeto de resposta Express.
 * @param next Próxima função no ciclo de middleware.
 */
export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1. Extrair o token da header Authorization
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Acesso negado. Token não fornecido ou formato inválido.' });
  }

  // Extrair o token (remove 'Bearer ')
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token ausente.' });
  }

  // 2. Configurar o segredo (Deve ser lido de variáveis de ambiente)
  // ATENÇÃO: Substitua 'YOUR_JWT_SECRET' pela sua chave real.
  const JWT_SECRET = process.env.JWT_SECRET || 'default_fallback_secret';

  try {
    // 3. Verificar e decodificar o token
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    // 4. Anexar os dados do usuário ao request
    req.user = decoded;

    // 5. Continuar para a próxima função no middleware/rota
    next();

  } catch (error) {
    // Erro de verificação do token (expirado, inválido, etc.)
    console.error('Erro na validação do JWT:', error);
    return res.status(403).json({ message: 'Token inválido ou expirado.' });
  }
};

// Exportar o middleware para uso
export default authenticateToken;
