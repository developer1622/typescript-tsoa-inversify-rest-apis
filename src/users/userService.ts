import { injectable } from "inversify";

// --- Model Definition ---
// This is the shape of our User data.
export interface User {
    id: number;
    name: string;
}

// --- "Database" ---
// The data is now managed inside the service.
let users: User[] = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
];
let nextId = 3;

// The @injectable() decorator marks this class as one that can be managed by Inversify
@injectable()
export class UserService {
    public getAll(): User[] {
        return users;
    }

    public get(id: number): User | undefined {
        return users.find(user => user.id === id);
    }

    public create(userDetails: { name: string }): User {
        const newUser: User = {
            id: nextId++,
            name: userDetails.name,
        };
        users.push(newUser);
        return newUser;
    }

    public update(id: number, userDetails: { name: string }): User | undefined {
        const user = this.get(id);
        if (user) {
            user.name = userDetails.name;
        }
        return user;
    }

    public delete(id: number): void {
        const index = users.findIndex(user => user.id === id);
        if (index !== -1) {
            users.splice(index, 1);
        }
    }
}
