import dotenv from 'dotenv';

dotenv.config();

export const dbConfig = {
  hana: {
    serverNode: process.env.DB_SERVER!,
    uid: process.env.DB_USER!,
    pwd: process.env.DB_PASSWORD!,
    encrypt: 'true',
    sslValidateCertificate: 'false',
  },
};