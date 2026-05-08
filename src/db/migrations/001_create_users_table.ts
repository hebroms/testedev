// Arquivo de migração para criar a tabela de usuários no SQLite.

export async function up(sqlite: any) {
  await sqlite.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      passwordHash TEXT NOT NULL,
      createdAt DATETIME NOT NULL
    )
  `);
}

export async function down(sqlite: any) {
  await sqlite.run(`
    DROP TABLE IF EXISTS users
  `);
}
