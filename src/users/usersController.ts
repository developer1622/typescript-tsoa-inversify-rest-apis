import { inject, injectable } from "inversify";
import {
    Body,
    Controller,
    Delete,
    Get,
    Path,
    Post,
    Put,
    Route,
    SuccessResponse,
    Tags
} from "tsoa";
import { TYPES } from "./types";
import { User, UserService } from "./userService";

@injectable() // The controller itself is now injectable
@Route("users")
@Tags("Users")
export class UsersController extends Controller {
  // Declare a private property to hold our service instance
  private userService: UserService;

  // The constructor now receives the UserService via dependency injection
  public constructor(@inject(TYPES.UserService) userService: UserService) {
    super();
    this.userService = userService;
  }

  @Get()
  public getUsers(): User[] {
    // The controller's job is now just to call the service
    return this.userService.getAll();
  }

  @Get("{id}")
  public getUser(id: number): User | undefined {
    return this.userService.get(id);
  }

  @SuccessResponse("201", "Created")
  @Post()
  public createUser(@Body() requestBody: { name: string }): User {
    this.setStatus(201);
    return this.userService.create(requestBody);
  }

  @Put("{id}")
  public updateUser(
    @Path() id: number,
    @Body() requestBody: { name: string }
  ): User | undefined {
    return this.userService.update(id, requestBody);
  }

  @SuccessResponse("204", "No Content")
  @Delete("{id}")
  public deleteUser(@Path() id: number): void {
    this.setStatus(204);
    this.userService.delete(id);
  }
}
