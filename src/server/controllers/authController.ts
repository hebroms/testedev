import { Request, Response } from 'express';
// Importar a função de hashing (assumindo que bcrypt está configurado no projeto)
import bcrypt from 'bcrypt';

// Nota: Em um projeto real, você injetaria um Service ou Model aqui para lidar com a persistência do usuário.

/**
 * Controller responsável pela lógica de autenticação (login).
 */
export class AuthController {

    /**
     * Lógica para processar o login de um usuário.
     * @param req O objeto de requisição Express.
     * @param res O objeto de resposta Express.
     */
    async login(req: Request, res: Response) {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email e senha são obrigatórios'
            });
        }

        try {
            // 1. Buscar o usuário no banco de dados (Simulação: Substituir pela chamada ao Service/Model)
            // Em um cenário real, você buscaria o hash da senha do DB.
            const user = await this.findUserByEmail(email);

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'Credenciais inválidas (Email ou Senha)'
                });
            }

            // 2. Comparar a senha fornecida com o hash armazenado no banco de dados.
            const isMatch = await bcrypt.compare(password, user.passwordHash);

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Credenciais inválidas (Email ou Senha)'
                });
            }

            // 3. Se a comparação for bem-sucedida, autenticação é válida.
            // Aqui você retornaria o token de autenticação (JWT) se estiver usando JWT.
            res.status(200).json({
                success: true,
                message: 'Login realizado com sucesso',
                userId: user.id // Retornar dados mínimos
            });

        } catch (error) {
            console.error('Erro durante o login:', error);
            res.status(500).json({
                success: false,
                message: 'Erro interno do servidor ao tentar realizar o login'
            });
        }
    }

    /**
     * Simulação de função para buscar o usuário (deve ser implementada com acesso ao DB).
     * @param email O email a ser buscado.
     */
    private async findUserByEmail(email: string): Promise<{ id: number, passwordHash: string }> {
        // *** SUBSTITUA ESTA LÓGICA PELA INTERAÇÃO REAL COM O BANCO DE DADOS (SQLite) ***
        // Exemplo de simulação para fins de teste:
        if (email === 'test@example.com') {
            // Simula o hash que seria retornado do DB
            return { id: 1, passwordHash: '$2b$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxx' }; 
        }
        throw new Error('Usuário não encontrado');
    }
}

// Exportar uma instância da classe para uso no Express
export const authController = new AuthController();
