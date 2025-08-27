import { Container } from "inversify";
import "reflect-metadata";
import { TYPES } from "./users/types";
import { UserService } from "./users/userService";

// Create the Inversify container
const container = new Container();

// Teach the container how to resolve dependencies.
// When something asks for a "UserService" (identified by TYPES.UserService),
// the container will provide a new instance of the UserService class.
container.bind<UserService>(TYPES.UserService).to(UserService);

export default container;
