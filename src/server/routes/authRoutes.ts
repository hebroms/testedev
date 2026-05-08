import { Router } from 'express';
import { loginController } from '../controllers/authController'; // Assumindo que o controller existe

const router = Router();

/**
 * Rotas de autenticação
 */
router.post('/login', loginController.login);

export default router;
