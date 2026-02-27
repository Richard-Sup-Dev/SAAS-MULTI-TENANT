"use strict";
// Setup para limpar DB, mockar seeds, etc. (ajuste conforme seu ambiente)
beforeAll(async () => {
    // await runMigrations();
    // await seedDatabase();
    // Garante DATABASE_URL para testes locais
    if (!process.env.DATABASE_URL) {
        process.env.DATABASE_URL = 'postgresql://postgres:postgres@localhost:5432/saas_test';
    }
});
afterAll(async () => {
    // await closeDbConnection();
});
