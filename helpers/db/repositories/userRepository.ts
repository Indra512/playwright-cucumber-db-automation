import { logger } from "@helpers/util/logger";
import { DBExecutor } from "../dbExecutor";

export class UserRepository {
    static deleteDraftById(userId: string) {
        logger.info(`Deleting user draft with id: ${userId}`);
        const query = `DELETE FROM "491D7EBE03DF4AFCB43E08581FC88999"."UAASERVICE_USERS_DRAFTS"
                       WHERE "ID" = '${userId}'`;
        const result = DBExecutor.execute(query);
        logger.info(`User draft with id: ${userId} deleted.`);
        return result;
    }
}