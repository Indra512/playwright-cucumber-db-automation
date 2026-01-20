import { AfterAll, BeforeAll } from "@cucumber/cucumber";
import { HanaDBClient } from "@helpers/db/hanaClient";
import { dbConfig } from "@helpers/env/db.env";
import { writeAllureEnvironment } from "@helpers/util/allureEnv";
import { logger } from "@helpers/util/logger";

BeforeAll(async function() {
    writeAllureEnvironment();
    logger.info('Connecting to HANA database before all tests...');
    HanaDBClient.connect(dbConfig.hana);
    logger.info('Connected to HANA database.');
});

AfterAll(async function() {
    logger.info('Disconnecting from HANA database after all tests...');
    HanaDBClient.disconnect();
    logger
});