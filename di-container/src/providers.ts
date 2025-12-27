import { Token } from "./tokens";

export type Scope = "singleton" | "transient";

export interface ValueProvider<T> {
  provide: Token<T>;
  useValue: T;
}

export interface FactoryProvider<T> {
  provide: Token<T>;
  useFactory: (container: any) => T;
}

export interface ClassProvider<T> {
  provide: Token<T>;
  useClass: new (...args: any[]) => T;
  scope?: Scope;
}

export type Provider<T> =
  | ValueProvider<T>
  | FactoryProvider<T>
  | ClassProvider<T>;
