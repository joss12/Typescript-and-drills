import { Token } from "./tokens";

const deps = new Map<Function, Token<any>[]>();

export function defineDeps(target: Function, dependencies: Token<any>[]) {
  deps.set(target, dependencies);
}

export function getDeps(target: Function): Token<any>[] {
  return deps.get(target) ?? [];
}
