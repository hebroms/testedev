import { Request, Response } from 'express';
import { ProductService } from '../services/productService'; // Assumindo a existência de um serviço para lógica de negócio

/**
 * Controller responsável pelas rotas relacionadas a produtos.
 */
export class ProductController {

    /**
     * Inicia a visualização de todos os produtos.
     * GET /products
     * @param req O objeto de requisição Express.
     * @param res O objeto de resposta Express.
     */
    async getAllProducts(req: Request, res: Response) {
        try {
            // Em um ambiente real, injetamos o serviço. Aqui assumimos que ele está disponível ou é instanciado.
            const productService = req.app.get<ProductService>('productService'); // Exemplo de injeção
            
            const products = await productService.findAll();

            if (!products) {
                return res.status(404).json({ success: false, data: null, error: 'Nenhum produto encontrado.' });
            }

            return res.status(200).json({
                success: true,
                data: products,
                error: null
            });
        } catch (error) {
            console.error('Erro ao buscar produtos:', error);
            return res.status(500).json({
                success: false,
                data: null,
                error: 'Erro interno do servidor ao buscar produtos.'
            });
        }
    }

    /**
     * Visualiza um produto específico pelo ID.
     * GET /products/:id
     * @param req O objeto de requisição Express (contém o ID no params).
     * @param res O objeto de resposta Express.
     */
    async getProductById(req: Request, res: Response) {
        const productId = parseInt(req.params.id);

        if (isNaN(productId)) {
            return res.status(400).json({
                success: false,
                data: null,
                error: 'ID de produto inválido.'
            });
        }

        try {
            const productService = req.app.get<ProductService>('productService'); // Exemplo de injeção
            
            const product = await productService.findById(productId);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    data: null,
                    error: `Produto com ID ${productId} não encontrado.`
                });
            }

            return res.status(200).json({
                success: true,
                data: product,
                error: null
            });
        } catch (error) {
            console.error(`Erro ao buscar produto ${productId}:`, error);
            return res.status(500).json({
                success: false,
                data: null,
                error: 'Erro interno do servidor ao buscar o produto.'
            });
        }
    }

    /**
     * Adiciona um novo produto (Exemplo de método POST, se necessário).
     * POST /products
     * @param req O objeto de requisição Express.
     * @param res O objeto de resposta Express.
     */
    async createProduct(req: Request, res: Response) {
        try {
            const productService = req.app.get<ProductService>('productService');
            const newProductData = req.body;

            // Validação básica (em um projeto real, isso seria feito em um DTO ou Service)
            if (!newProductData.name || !newProductData.price) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    error: 'Nome e preço são obrigatórios.'
                });
            }

            const createdProduct = await productService.create(newProductData);

            return res.status(201).json({
                success: true,
                data: createdProduct,
                error: null
            });
        } catch (error) {
            console.error('Erro ao criar produto:', error);
            return res.status(500).json({
                success: false,
                data: null,
                error: 'Erro interno do servidor ao criar o produto.'
            });
        }
    }
}
