import { DatabaseConfig } from "./databaseConfig.ts";

export class Logger {
    logAction(action: string) {
        const config = DatabaseConfig.getInstance();
        console.log(`Logge "${action}" an ${config.connectionString}`);
    }
}