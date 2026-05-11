/**
 * Arquivo de serviço para comunicação com a API do backend.
 * Utiliza a API nativa 'fetch' e garante tipagem forte em TypeScript.
 */

// Definição de tipos básicos para a resposta da API (pode ser expandido conforme necessário)
type ApiResponse<T> = {
  success: boolean,
  data: T,
  error: string | null
};

/**
 * Interface base para configurar a URL da API.
 */
interface ApiConfig {
  baseUrl: string;
}

/**
 * Interface de exemplo para um Produto (necessária para tipagem).
 */
export interface Product {
    id: number;
    name: string;
    price: number;
    description?: string;
}

/**
 * Serviço central para todas as interações HTTP com o backend.
 */
export class ApiService {
  private config: ApiConfig;

  /**
   * Construtor do serviço.
   * @param config Configurações da API, incluindo a URL base.
   */
  constructor(config: ApiConfig) {
    if (!config.baseUrl) {
      throw new Error("A baseUrl deve ser fornecida para a configuração da API.");
    }
    this.config = config;
  }

  /**
   * Função auxiliar para realizar a requisição HTTP.
   * @param endpoint O caminho relativo da rota (ex: /users).
   * @param options Opções de configuração do fetch (headers, method, body).
   * @returns Uma Promise que resolve para o corpo da resposta JSON.
   */
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${this.config.baseUrl}${endpoint};

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        // Tenta ler o corpo da resposta para obter detalhes do erro do servidor
        const errorBody = await response.json().catch(() => ({ message: `HTTP Error: ${response.status}` }));
        throw new Error(`Erro na API (${response.status}): ${errorBody.message || response.statusText}`);
      }

      // Se a resposta for vazia (ex: 204 No Content), tratamos isso.
      if (response.status === 204) {
        return { success: true, data: {} as T, error: null };
      }

      const data = await response.json() as T;
      return { success: true, data, error: null };

    } catch (error) {
      // Captura erros de rede ou erros lançados acima
      console.error(`Falha na requisição para ${url}:`, error);
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido ao comunicar com a API.";
      return { success: false, data: null, error: errorMessage};
    }
  }

  /**
   * Método para buscar dados (GET).
   * @template T O tipo de dado esperado na resposta.
   * @param endpoint O caminho da API.
   * @returns Uma Promise contendo a resposta formatada.
   */
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  /**
   * Método para enviar dados (POST).
   * @template T O tipo dos dados a serem enviados.
   * @param endpoint O caminho da API.
   * @param body Os dados a serem enviados no corpo da requisição.
   * @returns Uma Promise contendo a resposta formatada.
   */
  async post<T>(endpoint: string, body: T): Promise<ApiResponse<any>> {
    const response = await this.request<any>(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    return response;
  }

  /**
   * Método específico para buscar detalhes de um produto.
   * @param productId O ID do produto a ser buscado.
   * @returns Uma Promise contendo os detalhes do produto.
   */
  async getProduct(productId: number): Promise<ApiResponse<Product>> {
    const endpoint = `/products/${productId}`;
    return this.get<Product>(endpoint);
  }
}

// --- Exemplo de uso e configuração (Pode ser movido para um arquivo de configuração se necessário) ---

/**
 * Configuração padrão da API.
 * Substitua pela URL real do seu backend Express.
 */
const apiConfig: ApiConfig = {
  baseUrl: "http://localhost:3000"
};

// Instância singleton do serviço para fácil acesso em toda a aplicação
export const apiService = new ApiService(apiConfig);

// Exporta o tipo da instância para uso em outros módulos se necessário
type ApiServiceInstance = ApiService;
