import * as hanaClient from '@sap/hana-client';

export class HanaDBClient {
    private static connection: hanaClient.Connection | null = null;

    static connect(config: hanaClient.ConnectionOptions): hanaClient.Connection {
        if (!this.connection) {
            this.connection = hanaClient.createConnection();
            this.connection.connect(config);
        }
        return this.connection;
    }

    static disconnect(): void {
        if (this.connection) {
            this.connection.disconnect();
            this.connection = null;
        }
    }

    static getConnection(): hanaClient.Connection | null {
        return this.connection;
    }
}