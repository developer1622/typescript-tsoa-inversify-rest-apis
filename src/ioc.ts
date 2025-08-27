// This file is the bridge between tsoa and Inversify.
// tsoa will call this file's `getInstance` function to get a controller instance.
import { IocContainer } from "tsoa";
import container from "./inversify.config";

export const iocContainer: IocContainer = {
    get: <T>(controller: { new(...args: any[]): T }): T => {
        // The method to get an instance from the container is .get(), not .resolve()
        return container.get<T>(controller);
    },
};
