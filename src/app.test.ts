import { injectable } from "inversify";

// --- Model Definition ---
export interface User {
    id: number;
    name: string;
}

// --- "Database" ---
// We define the initial state here.
const initialUsers: User[] = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
];

let users: User[] = [];
let nextId = 1;

@injectable()
export class UserService {
    // The constructor now calls reset() to set the initial state.
    constructor() {
        this.reset();
    }

    // This is the new method the test file needs.
    // It performs a deep copy to ensure the initial data is never modified.
    public reset(): void {
        users = JSON.parse(JSON.stringify(initialUsers));
        nextId = 3;
    }

    public getAll(): User[] {
        return users;
    }

    public get(id: number): User | undefined {
        // Ensure the ID is treated as a number for comparison
        return users.find(user => user.id === Number(id));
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
        const index = users.findIndex(user => user.id === Number(id));
        if (index !== -1) {
            users.splice(index, 1);
        }
    }
}
