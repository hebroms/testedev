export interface Role {
  id: number;
  name: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Em um ambiente real com TypeORM ou Sequelize, esta seria a definição da entidade.
// Para SQLite puro, as definições de schema seriam feitas via migrações.
// Este arquivo define o contrato TypeScript para o modelo de Papel.
