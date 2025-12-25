import { Context } from "./context";

export type Middleware = (
  ctx: Context,
  next: () => Promise<void>,
) => Promise<void>;

export function compose(
  middlewares: Middleware[],
  handler: (ctx: Context) => Promise<void>,
) {
  return function (ctx: Context) {
    let index = -1;

    async function dispatch(i: number): Promise<void> {
      if (i <= index) {
        throw new Error("next() called multiple times");
      }

      index = i;

      const fn = i === middlewares.length ? handler : middlewares[i];

      if (!fn) return;

      await fn(ctx, () => dispatch(i + 1));
    }
    return dispatch(0);
  };
}
