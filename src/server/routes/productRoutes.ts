import { Router } from 'express';
import { getProductDetails } from '../controllers/productController'; // Assumindo que o controller existe e a função de lógica está lá

const router = Router();

/**
 * Rota para visualizar os detalhes de um produto específico.
 * GET /api/products/:id
 */
router.get("/:id", getProductDetails);

export default router;
