import { promisify } from "util";
import { HanaDBClient } from "./hanaClient";
import { logger } from "@helpers/util/logger";

export class DBExecutor {
    static async execute<T = any>(query: string): Promise<T> {
        const connection = HanaDBClient.getConnection();
        if (!connection) {
            throw new Error('No active database connection. Please connect first.');
        }
        const executeAsync = promisify(connection.exec).bind(connection);
        try {
            logger.debug(`Executing query: ${query}`);
            const result = await executeAsync(query);
            logger.info(`Query executed successfully.`);
            return result as T;
        } catch (error) {
            logger.error(`Error executing query: ${(error as Error).message}`);
            throw new Error(`Database query execution failed: ${(error as Error).message}`);
        }
    }
}