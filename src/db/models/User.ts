export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string; // Armazena o hash da senha
  createdAt: Date;
}

// Nota: Em um ambiente com TypeORM/Sequelize, esta interface seria a base para a entidade.
// Para SQLite puro, as definições de schema seriam gerenciadas por arquivos de migração.
