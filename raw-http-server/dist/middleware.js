"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compose = compose;
function compose(middlewares, handler) {
    return function (ctx) {
        let index = -1;
        async function dispatch(i) {
            if (i <= index) {
                throw new Error("next() called multiple times");
            }
            index = i;
            const fn = i === middlewares.length ? handler : middlewares[i];
            if (!fn)
                return;
            await fn(ctx, () => dispatch(i + 1));
        }
        return dispatch(0);
    };
}
//# sourceMappingURL=middleware.js.map