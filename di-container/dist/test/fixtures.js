"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.B = exports.A = exports.UsesCounter = exports.Counter = exports.UserService = exports.UserRepo = exports.Logger = void 0;
const reflect_1 = require("../src/reflect");
class Logger {
    log(msg) { }
}
exports.Logger = Logger;
class UserRepo {
    logger;
    constructor(logger) {
        this.logger = logger;
    }
}
exports.UserRepo = UserRepo;
class UserService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
}
exports.UserService = UserService;
class Counter {
    value = 0;
}
exports.Counter = Counter;
class UsesCounter {
    counter;
    constructor(counter) {
        this.counter = counter;
    }
}
exports.UsesCounter = UsesCounter;
class A {
    b;
    constructor(b) {
        this.b = b;
    }
}
exports.A = A;
class B {
    a;
    constructor(a) {
        this.a = a;
    }
}
exports.B = B;
(0, reflect_1.defineDeps)(A, [B]);
(0, reflect_1.defineDeps)(B, [A]);
(0, reflect_1.defineDeps)(UsesCounter, [Counter]);
