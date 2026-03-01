export class DatabaseConfig {
    private static instance: DatabaseConfig;
    connectionString: string;
    timeout: number;
    
    private constructor() {
        this.connectionString = "localhost:5432";
        this.timeout = 5000;
        console.log("--- Verbindung zur Datenbank wird aufgebaut... (teure Operation) ---");
    }

    public static getInstance(): DatabaseConfig {
        if (!DatabaseConfig.instance) {
            DatabaseConfig.instance = new DatabaseConfig();
        }
        return DatabaseConfig.instance;
    }

    setConnectionString(url: string) {
        this.connectionString = url;
    }
}