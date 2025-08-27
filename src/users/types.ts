// This file defines unique identifiers (Symbols) for our services.
// This prevents naming conflicts and is a core concept in Inversify.
const TYPES = {
  UserService: Symbol.for("UserService"),
};

export { TYPES };

