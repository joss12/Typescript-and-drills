"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// test/container.test.ts
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const container_1 = require("../src/container");
const reflect_1 = require("../src/reflect");
const fixtures_1 = require("./fixtures");
(0, reflect_1.defineDeps)(fixtures_1.UserRepo, [fixtures_1.Logger]);
(0, reflect_1.defineDeps)(fixtures_1.UserService, [fixtures_1.UserRepo]);
(0, node_test_1.test)("resolves class dependencies recusively", () => {
    const container = new container_1.Container();
    container.register(fixtures_1.Logger, {
        provide: fixtures_1.Logger,
        useClass: fixtures_1.Logger,
    });
    container.register(fixtures_1.UserRepo, {
        provide: fixtures_1.UserRepo,
        useClass: fixtures_1.UserRepo,
    });
    container.register(fixtures_1.UserService, {
        provide: fixtures_1.UserService,
        useClass: fixtures_1.UserService,
    });
    const service = container.resolve(fixtures_1.UserService);
    node_assert_1.default.ok(service instanceof fixtures_1.UserService);
    node_assert_1.default.ok(service.repo instanceof fixtures_1.UserRepo);
    node_assert_1.default.ok(service.repo.logger instanceof fixtures_1.Logger);
});
(0, node_test_1.test)("resolves value provider", () => {
    const container = new container_1.Container();
    const TOKEN = Symbol("config");
    container.register(TOKEN, {
        provide: TOKEN,
        useValue: { env: "dev" },
    });
    const value = container.resolve(TOKEN);
    node_assert_1.default.deepStrictEqual(value, { env: "dev" });
});
(0, node_test_1.test)("singleton scope returns same instance", () => {
    const container = new container_1.Container();
    container.register(fixtures_1.Counter, {
        provide: fixtures_1.Counter,
        useClass: fixtures_1.Counter,
    });
    const a = container.resolve(fixtures_1.Counter);
    const b = container.resolve(fixtures_1.Counter);
    node_assert_1.default.strictEqual(a, b);
});
(0, node_test_1.test)("transient scope returns new instance each time", () => {
    const container = new container_1.Container();
    container.register(fixtures_1.Counter, {
        provide: fixtures_1.Counter,
        useClass: fixtures_1.Counter,
        scope: "transient",
    });
    const a = container.resolve(fixtures_1.Counter);
    const b = container.resolve(fixtures_1.Counter);
    node_assert_1.default.notStrictEqual(a, b);
});
(0, node_test_1.test)("transient dependency is captured by singleton", () => {
    const container = new container_1.Container();
    container.register(fixtures_1.Counter, {
        provide: fixtures_1.Counter,
        useClass: fixtures_1.Counter,
        scope: "transient",
    });
    container.register(fixtures_1.UsesCounter, {
        provide: fixtures_1.UsesCounter,
        useClass: fixtures_1.UsesCounter,
    });
    const u1 = container.resolve(fixtures_1.UsesCounter);
    const u2 = container.resolve(fixtures_1.UsesCounter);
    node_assert_1.default.strictEqual(u1, u2);
    node_assert_1.default.strictEqual(u1.counter, u2.counter);
});
(0, node_test_1.test)("throws on circular dependency with clear path", () => {
    const container = new container_1.Container();
    container.register(fixtures_1.A, { provide: fixtures_1.A, useClass: fixtures_1.A });
    container.register(fixtures_1.B, { provide: fixtures_1.B, useClass: fixtures_1.B });
    node_assert_1.default.throws(() => container.resolve(fixtures_1.A), /Circular dependency detected/);
});
