/**
 * Interface que define o modelo de dados para um Produto.
 */
export interface Produto {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}
