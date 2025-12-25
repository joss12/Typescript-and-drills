"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Context = void 0;
class Context {
    req;
    res;
    request;
    params = {};
    state = {};
    constructor(req, res, request) {
        this.req = req;
        this.res = res;
        this.request = request;
    }
    // ---- Response helpers -----
    status(code) {
        this.res.statusCode = code;
        return this;
    }
    json(data) {
        this.res.setHeader("Content-Type", "application/json");
        this.res.end(JSON.stringify(data));
    }
    text(data) {
        this.res.setHeader("Content-Type", "text/plain");
        this.res.end(data);
    }
}
exports.Context = Context;
//# sourceMappingURL=context.js.map