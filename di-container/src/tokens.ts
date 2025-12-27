export type Class<T> = new (...args: any[]) => T;
export type Token<T> = symbol | Class<T>;
