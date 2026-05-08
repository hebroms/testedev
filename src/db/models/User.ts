export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string; // Armazena o hash da senha
  createdAt: Date;
}
