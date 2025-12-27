import { defineDeps } from "../src/reflect";

export class Logger {
  log(msg: string) {}
}

export class UserRepo {
  constructor(public logger: Logger) {}
}

export class UserService {
  constructor(public repo: UserRepo) {}
}

export class Counter {
  value = 0;
}

export class UsesCounter {
  constructor(public counter: Counter) {}
}

export class A {
  constructor(public b: B) {}
}

export class B {
  constructor(public a: A) {}
}

defineDeps(A, [B]);
defineDeps(B, [A]);

defineDeps(UsesCounter, [Counter]);
