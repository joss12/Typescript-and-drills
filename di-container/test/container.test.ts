// test/container.test.ts
import { test } from "node:test";
import assert from "node:assert";
import { Container } from "../src/container";
import { defineDeps } from "../src/reflect";

import {
  Logger,
  UserRepo,
  UserService,
  Counter,
  UsesCounter,
  A,
  B,
} from "./fixtures";

defineDeps(UserRepo, [Logger]);
defineDeps(UserService, [UserRepo]);

test("resolves class dependencies recusively", () => {
  const container = new Container();

  container.register(Logger, {
    provide: Logger,
    useClass: Logger,
  });

  container.register(UserRepo, {
    provide: UserRepo,
    useClass: UserRepo,
  });

  container.register(UserService, {
    provide: UserService,
    useClass: UserService,
  });

  const service = container.resolve(UserService);

  assert.ok(service instanceof UserService);
  assert.ok(service.repo instanceof UserRepo);
  assert.ok(service.repo.logger instanceof Logger);
});

test("resolves value provider", () => {
  const container = new Container();
  const TOKEN = Symbol("config");

  container.register(TOKEN, {
    provide: TOKEN,
    useValue: { env: "dev" },
  });

  const value = container.resolve(TOKEN);
  assert.deepStrictEqual(value, { env: "dev" });
});

test("singleton scope returns same instance", () => {
  const container = new Container();

  container.register(Counter, {
    provide: Counter,
    useClass: Counter,
  });

  const a = container.resolve(Counter);
  const b = container.resolve(Counter);

  assert.strictEqual(a, b);
});

test("transient scope returns new instance each time", () => {
  const container = new Container();

  container.register(Counter, {
    provide: Counter,
    useClass: Counter,
    scope: "transient",
  });

  const a = container.resolve(Counter);
  const b = container.resolve(Counter);

  assert.notStrictEqual(a, b);
});

test("transient dependency is captured by singleton", () => {
  const container = new Container();

  container.register(Counter, {
    provide: Counter,
    useClass: Counter,
    scope: "transient",
  });

  container.register(UsesCounter, {
    provide: UsesCounter,
    useClass: UsesCounter,
  });

  const u1 = container.resolve(UsesCounter);
  const u2 = container.resolve(UsesCounter);

  assert.strictEqual(u1, u2);
  assert.strictEqual(u1.counter, u2.counter);
});

test("throws on circular dependency with clear path", () => {
  const container = new Container();

  container.register(A, { provide: A, useClass: A });
  container.register(B, { provide: B, useClass: B });

  assert.throws(() => container.resolve(A), /Circular dependency detected/);
});
