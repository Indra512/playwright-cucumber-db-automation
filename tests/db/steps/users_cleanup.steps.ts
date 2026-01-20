import { Given } from '@cucumber/cucumber';
import { UserRepository } from '@helpers/db/repositories/userRepository';

Given('I delete user draft with id {string}', async (id: string) => {   
    const result = await UserRepository.deleteDraftById(id);
});