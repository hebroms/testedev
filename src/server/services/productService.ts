/**
 * Interface para representar um Produto.
 */
export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  // Adicionar outros campos relevantes do produto
}

/**
 * Interface para o contrato do repositório de produtos (simulação da camada de dados).
 */
interface ProductRepository {
  findById(id: number): Promise<Product | null>;
}

/**
 * Serviço responsável pela lógica de negócios relacionada a Produtos.
 */
export class ProductService {
  private readonly productRepository: ProductRepository;

  /**
   * Construtor do serviço.
   * @param productRepository O repositório usado para acessar os dados dos produtos.
   */
  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  /**
   * Busca os detalhes de um produto pelo seu ID.
   * @param productId O ID do produto a ser buscado.
   * @returns Uma Promise que resolve para o objeto Produto ou null se não encontrado.
   */
  async getProductById(productId: number): Promise<Product | null> {
    if (!productId) {
      throw new Error("ID do produto não pode ser nulo ou vazio.");
    }

    try {
      const product = await this.productRepository.findById(productId);
      if (product === null) {
        // Em um cenário real, você pode lançar um erro específico (ex: NotFoundError)
        console.warn(`Produto com ID ${productId} não encontrado.`);
        return null;
      }
      return product;
    } catch (error) {
      console.error(`Erro ao buscar produto com ID ${productId}:`, error);
      // Re-lançar o erro ou tratar conforme a política de erro do sistema
      throw new Error("Falha interna ao buscar os detalhes do produto.");
    }
  }

  // Outros métodos de serviço (ex: createProduct, updateProduct, etc.) seriam implementados aqui.
}